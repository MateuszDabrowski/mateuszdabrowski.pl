/**
 * Reading time and related articles for every article page.
 *
 * Once the docs are loaded, this plugin reads each doc under options.paths,
 * counts its words (reading.js), picks its related docs (related.js) and
 * hands both to the pages as global data. src/components/ArticleExtras.jsx
 * shows the time under the title and the related docs after the article, and
 * plugins/structured-data writes the same count into the article's markup.
 *
 * Frontmatter, per doc:
 *   reading_time: false   no time on the page or on links to it: a reference
 *                         page nobody reads end to end
 *   related: [...]        doc ids or page paths to list first, in this order.
 *                         An entry that matches no doc file fails the build,
 *                         as a broken link does. A draft is skipped until it
 *                         is published.
 *   related: false        no related articles on this page
 *
 * A draft is never listed as related, on the dev server either (related.js).
 *
 * Options:
 *   paths, exclude   which pages take part. An excluded page gets neither
 *                    feature and is never listed as related.
 *   readingTime      { wordsPerMinute, hideUnder: [paths with no time] },
 *                    the same object plugins/structured-data takes
 *   related          the ranking's settings (related.js)
 *
 * The global data is in every page's bundle, so it is kept small: one row per
 * doc ({ p: path, i: doc id, m: minutes, r: [rows of its related docs] }),
 * with related docs named by row number. Titles are not in it: every doc
 * page already has the title of every doc, by doc id.
 */
const fs = require('fs/promises');
const { existsSync } = require('fs');
const path = require('path');

const { countWords, readingMinutes, pagePath } = require('./reading');
const { pickRelated } = require('./related');

const PLUGIN_NAME = 'article-extras';
const DOCS_PLUGIN = 'docusaurus-plugin-content-docs';

/** A link target or a source path without its extension and trailing slash. */
const bare = (target) => target.replace(/\.mdx?$/, '').replace(/\/+$/, '');

module.exports = function articleExtrasPlugin(context, options) {
    const {
        docsPluginId = 'default',
        paths = ['/docs/'],
        exclude = [],
        readingTime = {},
        related = {},
    } = options;
    const excluded = exclude.map(pagePath);

    return {
        name: PLUGIN_NAME,

        async allContentLoaded({ allContent, actions }) {
            const versions = allContent[DOCS_PLUGIN]?.[docsPluginId]?.loadedVersions ?? [];
            const listed = versions
                .flatMap((version) => version.docs)
                // A production build has no drafts. The dev server renders them, with their time and links.
                .filter((doc) => !doc.unlisted)
                .filter((doc) => {
                    const page = pagePath(doc.permalink);
                    return paths.some((prefix) => page.startsWith(prefix)) && !excluded.includes(page);
                })
                .sort((a, b) => a.permalink.localeCompare(b.permalink));
            const sources = await Promise.all(listed.map((doc) => (
                fs.readFile(path.join(context.siteDir, doc.source.replace(/^@site\//, '')), 'utf8')
            )));

            // Articles link to each other by file ("/docs/.../sql-join.mdx") or by page path.
            const rowOf = new Map();
            listed.forEach((doc, row) => {
                rowOf.set(bare(doc.source.replace(/^@site/, '')), row);
                rowOf.set(bare(doc.permalink), row);
            });
            // The row of a `related` entry, or null for a doc that is not listed
            // here: a draft in a production build, an unlisted or excluded page.
            const find = (entry, from) => {
                const wanted = String(entry).replace(/^\/+|\/+$/g, '');
                const byId = listed.findIndex((doc) => doc.id === wanted);
                const row = byId >= 0 ? byId : rowOf.get(bare(`/${wanted}`));
                if (row !== undefined) return row;
                // As a doc id, or as a page path with the route's first part cut off.
                const files = [bare(wanted), bare(wanted).replace(/^[^/]+\//, '')];
                const onDisk = versions.some((version) => files.some((file) => (
                    ['.mdx', '.md'].some((extension) => existsSync(path.join(version.contentPath, file + extension)))
                )));
                if (!onDisk) {
                    throw new Error(`[${PLUGIN_NAME}] "${entry}" in the related list of ${from} matches no doc. Use a doc id or a page path.`);
                }
                return null;
            };

            const picks = pickRelated(listed.map((doc, row) => ({
                title: doc.title,
                tags: doc.tags.map((tag) => tag.label),
                links: [...sources[row].matchAll(/[("'](\/[^)"'#?\s]+)/g)]
                    .map((match) => rowOf.get(bare(match[1])))
                    .filter((target) => target !== undefined),
                folder: path.dirname(doc.source),
                updated: doc.lastUpdatedAt,
                // The dev server loads a draft with draft: false, so the frontmatter decides.
                draft: doc.draft || doc.frontMatter.draft === true,
                manual: doc.frontMatter.related === false
                    ? false
                    : (doc.frontMatter.related ?? []).map((entry) => find(entry, doc.source)).filter((target) => target !== null),
            })), related);

            actions.setGlobalData({
                docs: listed.map((doc, row) => ({
                    p: pagePath(doc.permalink),
                    i: doc.id,
                    m: readingMinutes(doc, countWords(sources[row]), readingTime),
                    r: picks[row],
                })),
            });
        },
    };
};
