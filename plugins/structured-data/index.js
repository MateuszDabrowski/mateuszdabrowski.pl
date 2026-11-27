/**
 * schema.org TechArticle markup for every article page.
 *
 * After the build, this plugin writes a JSON-LD block into the <head> of each
 * doc page under options.articlePaths. The block names the author by the @id
 * of the Person on the About page, carries the licence, and dates the article:
 * dateModified from the doc's last commit (as the page footer shows it) and
 * datePublished from the commit that first added the file. A doc can state
 * its own release date in frontmatter (`published: YYYY-MM-DD`), which wins.
 * That is for an article whose first commit is older than its release, as
 * with a draft that was once tracked here. It also carries the word count
 * and the reading time the page shows.
 *
 * Beside it go the Open Graph tags that say the same to link previews and to
 * crawlers that do not read JSON-LD: og:type article, the two dates and the
 * author's page. Docusaurus sets og:type on blog posts only, so docs had none.
 *
 * It writes into the built HTML, not through React, because the first-commit
 * date only exists at build time and crawlers read the static HTML anyway.
 * Page bundles stay the same size.
 */
const fs = require('fs/promises');
const path = require('path');
const { execFile } = require('child_process');
const { promisify } = require('util');

const { productsInSource } = require('../product-names');
const { countWords, readingMinutes } = require('../article-extras/reading');

const run = promisify(execFile);
const DOCS_PLUGIN = 'docusaurus-plugin-content-docs';

/** The public page path: docs permalinks carry no trailing slash. */
const pagePath = (permalink) => `${permalink.replace(/\/+$/, '')}/`;

/** A value made safe for a double-quoted HTML attribute. */
const attribute = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Date of the commit that first added the file, following renames. */
async function firstCommitDate(file, cwd) {
    try {
        const { stdout } = await run('git', ['log', '--follow', '--diff-filter=A', '--format=%aI', '--', file], { cwd });
        const dates = stdout.trim().split('\n').filter(Boolean);
        return dates.length ? dates[dates.length - 1] : undefined;
    } catch {
        return undefined;
    }
}

/**
 * The release date a doc states in frontmatter (`published: YYYY-MM-DD`), as
 * a date without a time, or undefined when it states none. YAML reads an
 * unquoted date as a Date, so both that and a string are taken.
 */
function statedDate(value, source) {
    if (value === undefined || value === null) return undefined;
    const date = value instanceof Date ? value : new Date(String(value));
    if (Number.isNaN(date.getTime())) {
        throw new Error(`structured-data: "published" in ${source} is not a date (use YYYY-MM-DD).`);
    }
    return date.toISOString().slice(0, 10);
}

/** Runs fn over items, at most `limit` at a time. */
async function mapLimited(items, limit, fn) {
    const results = [];
    let next = 0;
    const worker = async () => {
        while (next < items.length) {
            const idx = next;
            next += 1;
            results[idx] = await fn(items[idx]);
        }
    };
    await Promise.all(Array.from({ length: limit }, worker));
    return results;
}

module.exports = function structuredDataPlugin(context, options) {
    const {
        person,
        license,
        articlePaths = ['/docs/'],
        exclude = [],
        readingTime = {},
    } = options;
    const siteUrl = context.siteConfig.url.replace(/\/+$/, '');
    const defaultImage = context.siteConfig.themeConfig.image;
    const excluded = exclude.map(pagePath);

    return {
        name: 'structured-data',

        async postBuild({ outDir, plugins }) {
            const docs = plugins
                .filter((plugin) => plugin.name === DOCS_PLUGIN)
                .flatMap((plugin) => plugin.content.loadedVersions.flatMap((version) => version.docs))
                .filter((doc) => !doc.unlisted && !doc.draft)
                .filter((doc) => {
                    const page = pagePath(doc.permalink);
                    return articlePaths.some((prefix) => page.startsWith(prefix)) && !excluded.includes(page);
                });

            const author = { '@type': 'Person', '@id': person.id, name: person.name, url: person.url };

            await mapLimited(docs, 8, async (doc) => {
                const file = path.join(outDir, pagePath(doc.permalink), 'index.html');
                const html = await fs.readFile(file, 'utf8');
                if (html.includes('"@type":"TechArticle"')) return;

                const url = siteUrl + pagePath(doc.permalink);
                const image = doc.frontMatter.image || defaultImage;
                const sourcePath = doc.source.replace(/^@site\//, '');
                const published = statedDate(doc.frontMatter.published, sourcePath)
                    ?? await firstCommitDate(sourcePath, context.siteDir);
                // Products marked with :product[...], with every other name they had.
                const source = await fs.readFile(path.join(context.siteDir, sourcePath), 'utf8');
                const about = productsInSource(source)
                    .map((product) => ({ '@type': 'Thing', name: product.display.name, alternateName: product.alternateNames }));
                // The same count and minutes the page shows (plugins/article-extras).
                const wordCount = countWords(source);
                const minutes = readingMinutes(doc, wordCount, readingTime);
                const article = {
                    '@context': 'https://schema.org',
                    '@type': 'TechArticle',
                    '@id': `${url}#article`,
                    headline: doc.title,
                    description: doc.description || undefined,
                    url,
                    mainEntityOfPage: url,
                    image: image ? `${siteUrl}/${image.replace(/^\//, '')}` : undefined,
                    datePublished: published,
                    dateModified: doc.lastUpdatedAt ? new Date(doc.lastUpdatedAt).toISOString() : undefined,
                    inLanguage: 'en',
                    wordCount,
                    timeRequired: minutes ? `PT${minutes}M` : undefined,
                    keywords: doc.tags.length ? doc.tags.map((tag) => tag.label) : undefined,
                    about: about.length ? about : undefined,
                    author,
                    publisher: author,
                    license,
                    isAccessibleForFree: true,
                };
                // "<" escaped so no string in the data can close the script tag.
                const json = JSON.stringify(article).replace(/</g, '\\u003c');
                const tag = `<script type="application/ld+json">${json}</script>`;
                // A page that sets its own og:type keeps it.
                const openGraph = html.includes('property="og:type"') ? '' : [
                    ['og:type', 'article'],
                    ['article:published_time', article.datePublished],
                    ['article:modified_time', article.dateModified],
                    ['article:author', person.url],
                ]
                    .filter(([, value]) => value)
                    .map(([property, value]) => `<meta property="${property}" content="${attribute(value)}">`)
                    .join('');
                await fs.writeFile(file, html.replace('</head>', `${openGraph}${tag}</head>`));
            });
        },
    };
};
