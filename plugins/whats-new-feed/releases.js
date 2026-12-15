/**
 * The app releases of src/data/whatsNew.mjs, joined with each app's entry in
 * src/data/apps.js. Two plugins read them: this one (the What's new rows and
 * the feeds) and plugins/llms-txt (the Recent releases list in an app page's
 * Markdown copy).
 *
 * An app entry names its app and version and says what the release brought:
 * { date, kind: 'App', app: 'Slot', version: '1.8', summary, notes: [...] }.
 * What the app is comes from apps.js, written once: its pitch is the row's
 * intro, and its url the row's link. The title is the app and the version
 * ("Slot 1.8"), and a row's id is made of its date and title, so an entry
 * written this way keeps the id of the same release written before.
 *
 * Only major and minor releases get an entry (the author, 14 December 2026):
 * a version with a third number fails the build.
 *
 * history: true marks a release written in afterwards, for the app page's
 * full list. It shows on the app's page only: never on the homepage or the
 * What's new page, and never in the feeds, where it would reach a reader's
 * app as news long after the day (the author, 14 December 2026).
 */
const { statSync } = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { loadFreshModule } = require('@docusaurus/utils');

const DATA_FILE = 'src/data/whatsNew.mjs';
const APPS_FILE = 'src/data/apps.js';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "2026-12-11" -> "11 December 2026" */
const ukDate = (iso) => {
    const [year, month, day] = iso.split('-');
    return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
};

/** "2026-12-11" -> "11 Dec 2026", as the release list and the What's new rows write a date. */
const shortDate = (iso) => {
    const [day, month, year] = ukDate(iso).split(' ');
    return `${day} ${month.slice(0, 3)} ${year}`;
};

// A link in a summary or a note, written as in Markdown: [Diagramforce](/diagramforce/).
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** A text without its links, for the rows and for a feed's plain description. */
const plain = (text) => text.replace(LINK, '$1');

/** A text as pieces: strings, and { text, to } for each link. */
function pieces(text) {
    const out = [];
    let from = 0;
    for (const match of text.matchAll(LINK)) {
        if (match.index > from) out.push(text.slice(from, match.index));
        out.push({ text: match[1], to: match[2] });
        from = match.index + match[0].length;
    }
    if (from < text.length) out.push(text.slice(from));
    return out;
}

/** "2026-11-21" and "Shelf 1.2" -> "2026-11-21-shelf-1-2": a row's anchor and its id in the feeds. */
const rowId = (date, title) => `${date}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

/**
 * The list and the apps as saved now. whatsNew.mjs is loaded from a new address for every saved
 * version, or Node hands back the list it loaded first. apps.js is ES module syntax in a .js file,
 * which Node will not import as it is, so it goes through the loader Docusaurus uses for its config.
 */
async function loadData(siteDir, dataFile = DATA_FILE, appsFile = APPS_FILE) {
    const listFile = path.join(siteDir, dataFile);
    const { whatsNew } = await import(`${pathToFileURL(listFile).href}?saved=${statSync(listFile).mtimeMs}`);
    const { apps } = await loadFreshModule(path.join(siteDir, appsFile));
    return { whatsNew, apps };
}

/**
 * One app entry as a row, or an error that names what is missing.
 *
 * lines are what a row shows under its title on the homepage and the What's new page, and what
 * a feed entry's body starts with: the intro, then the release from "New:". description is the
 * two as one text, for a feed reader that lists entries without a body.
 *
 * change is the summary for the app's own page, where the heading above it names the app:
 * "Slot now offers to format..." reads "Offers to format..." there (the author, 15 December
 * 2026). change and notes are lists of pieces, as they may hold links. The rows take the
 * summary without its links, as a row's title is its link.
 */
function appRow(entry, apps, dataFile = DATA_FILE) {
    const fail = (why) => new Error(`[whats-new-feed] An app entry of ${dataFile} ${why}: ${JSON.stringify(entry)}`);
    const app = apps.find((item) => item.title === entry.app);
    if (!app) throw fail(`names no app of ${APPS_FILE} (app is its title)`);
    if (!/^\d+\.\d+$/.test(entry.version ?? '')) throw fail('needs a version as major.minor (patch releases get no entry)');
    if (!entry.summary) throw fail('needs a summary');
    // Notes may be left out where the release's own notes say no more than its summary.
    if (entry.notes !== undefined && (!Array.isArray(entry.notes) || entry.notes.some((note) => typeof note !== 'string' || !note))) {
        throw fail('has notes that are not a list of lines');
    }
    const title = `${app.title} ${entry.version}`;
    const summary = plain(entry.summary);
    const lines = [app.pitch, `New: ${summary}`];
    const opening = `${app.title} now `;
    const change = entry.summary.startsWith(opening)
        ? entry.summary.charAt(opening.length).toUpperCase() + entry.summary.slice(opening.length + 1)
        : entry.summary;
    return {
        id: rowId(entry.date, title),
        date: entry.date,
        kind: 'App',
        app: app.title,
        version: entry.version,
        title,
        url: app.url,
        intro: app.pitch,
        // The version line of the app's first screen (LiveVersion in AppPage.jsx).
        label: `Version ${entry.version} (${shortDate(entry.date)})`,
        summary,
        change: pieces(change),
        notes: (entry.notes ?? []).map(pieces),
        history: entry.history === true,
        lines,
        description: lines.join(' '),
    };
}

/** Every app release, newest first. */
async function loadAppReleases(siteDir) {
    const { whatsNew, apps } = await loadData(siteDir);
    return whatsNew
        .filter((entry) => !entry.doc)
        .map((entry) => appRow(entry, apps))
        .sort((first, second) => second.date.localeCompare(first.date));
}

module.exports = { DATA_FILE, APPS_FILE, ukDate, rowId, loadData, appRow, loadAppReleases };
