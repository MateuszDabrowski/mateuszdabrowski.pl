/**
 * What's new: the rows for the homepage and the What's new page, and the RSS
 * and Atom feeds of them, behind a switch.
 *
 * The list is src/data/whatsNew.mjs. This plugin turns it into rows:
 * - An article entry is a date and a path. The plugin takes the row's title
 *   from the article and its text from the article's lead (its <LeadText>,
 *   the line under the title), so every article row reads the way its
 *   article opens. A draft gets no row.
 * - An app keeps the row of its newest release only.
 * - Rows are sorted newest first, and each gets an id made of its date and
 *   title ("2026-11-21-shelf-1-2"). The id is the row's anchor on the What's
 *   new page and the item's id in the feeds, so it must not change once the
 *   feed is on: a feed reader would show the row as new again.
 * The rows go to a generated file the site imports
 * (src/components/WhatsNewFeed.jsx), and the feeds are written from the same
 * rows. So the What's new page (/whats-new/) is the preview of the feeds:
 * same rows, same order, same title, date, text and link.
 *
 * publish: false (the default)  No feed is public. The build writes no feed
 *     file and no page's <head> names one.
 * publish: true   The production build writes /rss.xml and /atom.xml, and
 *     every page's <head> names both so browsers and readers find them.
 * The What's new page and the navbar read the same switch for their links
 * (docusaurus.config.js sets all three from one constant).
 *
 * The dev server never writes the files: Docusaurus runs postBuild in a
 * production build only. Check the rows on the What's new page.
 *
 * Options: publish, title, description, author { name, url }, pagePath.
 */
const fs = require('fs/promises');
const { existsSync, statSync } = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const { buildFeeds } = require('./feeds');

const PLUGIN_NAME = 'whats-new-feed';
const DOCS_PLUGIN = 'docusaurus-plugin-content-docs';
const RSS_PATH = '/rss.xml';
const ATOM_PATH = '/atom.xml';

/** The public page path: docs permalinks carry no trailing slash. */
const pagePath = (permalink) => `${permalink.replace(/\/+$/, '')}/`;

/** A path without its extension and trailing slash. */
const bare = (target) => target.replace(/\.mdx?$/, '').replace(/\/+$/, '');

/**
 * The text an article's <LeadText content="..."> names, in either kind of
 * quotes. Most articles write <LeadText /> and show their description as the
 * lead: this returns nothing for them, and the row takes the description.
 */
function leadOf(source) {
    const match = source.match(/<LeadText\s+content=\s*(?:"([^"]*)"|'([^']*)')/);
    return match ? (match[1] ?? match[2]) : undefined;
}

module.exports = function whatsNewFeedPlugin(context, options) {
    const {
        publish = false,
        title = `${context.siteConfig.title} - What's new`,
        description = '',
        author = { name: context.siteConfig.title, url: context.siteConfig.url },
        pagePath: listPath = '/whats-new/',
        dataFile = 'src/data/whatsNew.mjs',
        docsPluginId = 'default',
    } = options;
    const listFile = path.join(context.siteDir, dataFile);
    // The rows of the last load: the feeds are written from them after the build.
    let rows = [];

    return {
        name: PLUGIN_NAME,

        // A change to the list reloads the rows on the dev server.
        getPathsToWatch() {
            return [listFile];
        },

        async allContentLoaded({ allContent, actions }) {
            // A new address for every saved version, or Node hands back the list it loaded first.
            const { whatsNew } = await import(`${pathToFileURL(listFile).href}?saved=${statSync(listFile).mtimeMs}`);
            const versions = allContent[DOCS_PLUGIN]?.[docsPluginId]?.loadedVersions ?? [];
            const byPath = new Map(versions.flatMap((version) => version.docs).map((doc) => [bare(doc.permalink), doc]));

            const found = [];
            for (const entry of whatsNew) {
                if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date ?? '')) {
                    throw new Error(`[${PLUGIN_NAME}] An entry of ${dataFile} has no date as YYYY-MM-DD: ${JSON.stringify(entry)}`);
                }
                if (!entry.doc) {
                    if (!entry.title || !entry.url || !entry.description) {
                        throw new Error(`[${PLUGIN_NAME}] An app entry of ${dataFile} needs title, url and description: ${JSON.stringify(entry)}`);
                    }
                    found.push({ date: entry.date, kind: entry.kind ?? 'App', title: entry.title, url: entry.url, description: entry.description });
                    continue;
                }
                const wanted = bare(`/${String(entry.doc).replace(/^\/+/, '')}`);
                const doc = byPath.get(wanted);
                if (!doc) {
                    // Not loaded: a draft in a production build. With no file behind the path it is a typo.
                    const file = wanted.replace(/^\/[^/]+\//, '');
                    const onDisk = versions.some((version) => ['.mdx', '.md'].some((extension) => existsSync(path.join(version.contentPath, file + extension))));
                    if (!onDisk) {
                        throw new Error(`[${PLUGIN_NAME}] "${entry.doc}" in ${dataFile} is no article's page path.`);
                    }
                    continue;
                }
                // The dev server loads a draft with draft: false, so the frontmatter decides.
                if (doc.draft || doc.unlisted || doc.frontMatter.draft === true) continue;
                const source = await fs.readFile(path.join(context.siteDir, doc.source.replace(/^@site\//, '')), 'utf8');
                found.push({
                    date: entry.date,
                    kind: 'Doc',
                    title: doc.title,
                    url: pagePath(doc.permalink),
                    description: leadOf(source) ?? doc.description ?? '',
                });
            }

            const apps = new Set();
            rows = found
                .sort((first, second) => second.date.localeCompare(first.date))
                // Newest first by now, so the first row of an app is its newest release.
                .filter((row) => row.kind !== 'App' || (!apps.has(row.url) && apps.add(row.url)))
                .map((row) => ({
                    ...row,
                    id: `${row.date}-${row.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
                }));

            await actions.createData('entries.json', JSON.stringify(rows));
            // What the pages need to know about the feeds: whether to link to them, where
            // they are, and the feed's own title and description for the dev-server note.
            actions.setGlobalData({ publish, rss: RSS_PATH, atom: ATOM_PATH, title, description });
        },

        injectHtmlTags() {
            if (!publish) return {};
            return {
                headTags: [
                    { tagName: 'link', attributes: { rel: 'alternate', type: 'application/rss+xml', title, href: RSS_PATH } },
                    { tagName: 'link', attributes: { rel: 'alternate', type: 'application/atom+xml', title, href: ATOM_PATH } },
                ],
            };
        },

        async postBuild({ outDir }) {
            if (!publish) return;
            const { rss, atom } = buildFeeds(rows, {
                siteUrl: context.siteConfig.url.replace(/\/+$/, ''),
                pagePath: listPath,
                rssPath: RSS_PATH,
                atomPath: ATOM_PATH,
                title,
                description,
                author,
                language: context.siteConfig.i18n?.defaultLocale ?? 'en',
            });
            await fs.writeFile(path.join(outDir, RSS_PATH), rss);
            await fs.writeFile(path.join(outDir, ATOM_PATH), atom);
        },
    };
};
