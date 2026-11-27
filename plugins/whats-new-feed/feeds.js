/**
 * Writes the What's new list as an RSS 2.0 and an Atom 1.0 document.
 *
 * Both are plain strings built here, with no feed library: the list is small,
 * and each format needs a dozen elements. What a feed reader shows for an
 * entry is its title, its date and its description, with a link to its url.
 * The What's new page shows the same four things in the same order, so that
 * page is the preview of the feed.
 *
 * The link, twice. A reader opens an entry's url from its title or its own
 * button, which is easy to miss, so each entry also carries a body: the
 * description, then a line that links to the url ("Read the full article").
 * RSS has it in content:encoded and Atom in content. The plain description
 * and summary stay as they were, for readers that list entries without a
 * body. The page needs no such line, as a row's title is the link there.
 *
 * Dates. An entry has a day and no time. The feeds give it noon UTC, so no
 * reader in any time zone shows it on the day before or after. The feed's own
 * "updated" date is the newest entry's, not the build's, so a build that adds
 * nothing leaves both files byte for byte the same.
 */

/** Text made safe for XML content and attributes. */
const xml = (text) => String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const noon = (date) => new Date(`${date}T12:00:00Z`);

/** What the link under an entry's text says, by the kind of page it opens. */
const LINK_TEXT = { Doc: 'Read the full article', App: 'Open the app page' };

/** An entry's body as HTML: its description, then the link to its page. */
const body = (item) => `<p>${xml(item.description)}</p><p><a href="${xml(item.link)}">${xml(LINK_TEXT[item.kind] ?? 'Read more')}</a></p>`;

/**
 * @param {Array} entries - feedEntries() of src/data/whatsNew.mjs: newest first,
 *   each with id, date, kind, title, url and description.
 * @param {object} site - siteUrl, pagePath (the What's new page), rssPath,
 *   atomPath, title, description, author { name, url }, language.
 * @return {{ rss: string, atom: string }} The two documents.
 */
function buildFeeds(entries, site) {
    const absolute = (target) => (/^https?:/.test(target) ? target : `${site.siteUrl}${target}`);
    const page = absolute(site.pagePath);
    const items = entries.map((entry) => ({
        ...entry,
        link: absolute(entry.url),
        // The row's anchor on the What's new page: unique, and it resolves.
        guid: `${page}#${entry.id}`,
        when: noon(entry.date),
    }));
    const updated = items.length ? items[0].when : noon('1970-01-01');

    const rss = [
        '<?xml version="1.0" encoding="utf-8"?>',
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
        '<channel>',
        `<title>${xml(site.title)}</title>`,
        `<link>${xml(page)}</link>`,
        `<description>${xml(site.description)}</description>`,
        `<language>${xml(site.language)}</language>`,
        `<lastBuildDate>${updated.toUTCString()}</lastBuildDate>`,
        `<atom:link href="${xml(absolute(site.rssPath))}" rel="self" type="application/rss+xml"/>`,
        ...items.map((item) => [
            '<item>',
            `<title>${xml(item.title)}</title>`,
            `<link>${xml(item.link)}</link>`,
            `<guid isPermaLink="false">${xml(item.guid)}</guid>`,
            `<pubDate>${item.when.toUTCString()}</pubDate>`,
            `<category>${xml(item.kind)}</category>`,
            `<description>${xml(item.description)}</description>`,
            `<content:encoded>${xml(body(item))}</content:encoded>`,
            '</item>',
        ].join('\n')),
        '</channel>',
        '</rss>',
        '',
    ].join('\n');

    const atom = [
        '<?xml version="1.0" encoding="utf-8"?>',
        `<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="${xml(site.language)}">`,
        `<id>${xml(page)}</id>`,
        `<title>${xml(site.title)}</title>`,
        `<subtitle>${xml(site.description)}</subtitle>`,
        `<updated>${updated.toISOString()}</updated>`,
        `<link rel="self" type="application/atom+xml" href="${xml(absolute(site.atomPath))}"/>`,
        `<link rel="alternate" type="text/html" href="${xml(page)}"/>`,
        `<author><name>${xml(site.author.name)}</name><uri>${xml(site.author.url)}</uri></author>`,
        ...items.map((item) => [
            '<entry>',
            `<id>${xml(item.guid)}</id>`,
            `<title>${xml(item.title)}</title>`,
            `<link rel="alternate" type="text/html" href="${xml(item.link)}"/>`,
            `<published>${item.when.toISOString()}</published>`,
            `<updated>${item.when.toISOString()}</updated>`,
            `<category term="${xml(item.kind)}"/>`,
            `<summary>${xml(item.description)}</summary>`,
            `<content type="html">${xml(body(item))}</content>`,
            '</entry>',
        ].join('\n')),
        '</feed>',
        '',
    ].join('\n');

    return { rss, atom };
}

module.exports = { buildFeeds };
