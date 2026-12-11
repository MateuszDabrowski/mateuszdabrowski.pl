/**
 * What's new: the newest things on the site, hand-curated. One list for
 * three places, so they cannot disagree:
 * - the homepage panel (src/pages/index.js), which shows the newest six with
 *   at most two app rows, so a run of app releases cannot push the docs out,
 * - the What's new page (src/pages/whats-new.js), which shows every row,
 * - the RSS and Atom feeds, which carry every row once the feed is on.
 * plugins/whats-new-feed reads this file and prepares the rows for all three.
 *
 * Two kinds of entry:
 *
 * An article: { date: 'YYYY-MM-DD', doc: '/docs/.../' }
 *   The date you announce it and the article's page path. Nothing else: the
 *   row's title is the article's title and its text is the article's lead
 *   (its description, or the text its <LeadText> names), so every article
 *   row reads the way its article opens.
 *   A draft is left out until it is published. A path with no article behind
 *   it fails the build.
 *
 * An app release: { date, kind: 'App', title, url, description }
 *   Only the newest entry of each app is shown (entries with the same url
 *   are one app). The key is on articles, and an app's page carries its own
 *   history. An older release may stay here or go.
 *
 * A feed reader shows the title, the date and the text and links to the url,
 * so write an app's description to stand on its own: what the app is, then
 * " New: " and what the release brought. The rows and a feed entry's body show
 * the part from "New:" on its own line. Keep the space before "New:": the
 * split looks for it.
 *
 * This file is .mjs so that Node can load it as it is. It must not import
 * anything.
 */
export const whatsNew = [
    {
        date: '2026-12-11',
        kind: 'App',
        title: 'Slot 1.8',
        url: '/slot/',
        description: 'Slot works with all your Google and Microsoft accounts in one place. New: Slot now offers to format Markdown pasted into emails and messages, alerts you on the rail and with a notification about new Google Chat messages, automatically tags new favourites, and supports pinch to zoom on all apps.',
    },
    {
        date: '2026-12-09',
        kind: 'App',
        title: 'Diagramforce 1.30',
        url: '/diagramforce/',
        description: 'Free Salesforce diagramming in your browser, plus a Claude plugin that turns your org\'s metadata into editable diagrams. New: Data 360 semantic models and their metrics as diagrams, Gantt plans in days instead of dates, Venns for UNION, INTERSECT and EXCEPT, and over a dozen smaller improvements and fixes.',
    },
    {
        date: '2026-12-04',
        kind: 'App',
        title: 'Diagramforce 1.29',
        url: '/diagramforce/',
        description: 'Free Salesforce diagramming in your browser, plus a Claude plugin that turns your org\'s metadata into editable diagrams. New: reworked menus, comments on any diagram, a timeline of when a new Data 360 record is usable, and imports for Agentforce agents, SQL queries and Data 360 calculated insights.',
    },
    {
        date: '2026-11-30',
        kind: 'App',
        title: 'Diagramforce 1.28',
        url: '/diagramforce/',
        description: 'Free Salesforce diagramming in your browser, plus a Claude plugin that turns your org\'s metadata into editable diagrams. New: one paste draws your Salesforce objects, Data 360 data model objects, batch data transforms or context definitions, any diagram embeds in Notion, Confluence, SharePoint or your own site, and the Claude plugin installs from its own marketplace.',
    },
    { date: '2026-11-27', doc: '/docs/salesforce/data-360/config/licensing/' },
    {
        date: '2026-11-21',
        kind: 'App',
        title: 'Shelf 1.2',
        url: '/shelf/',
        description: 'The small things you keep retyping, encrypted on your device and one tap from your clipboard. New: an Expiring section for stuff that runs out within three days, a shorter long-press menu, iPhone Duo support, and arrival reminders that show the door code in their title.',
    },
    {
        date: '2026-11-19',
        kind: 'App',
        title: 'Strum 1.12',
        url: '/strum/',
        description: 'A clean, focused tablature editor for ukulele and guitar. Write tabs, play them back to check your timing, tune your instrument, and practise with a metronome that auto-scrolls the tab. New: grace notes, swing, accents and staccato, 1st and 2nd endings, a tempo for each section, and a layout made for iPhone Duo.',
    },
    {
        date: '2026-11-15',
        kind: 'App',
        title: 'SQL Studio 1.5',
        url: '/sql-studio/',
        description: 'Query Studio, rebuilt inside your own MCE account, free and open source. New: a Venn that shows which rows a JOIN returns, a timeline that shows which dates a condition keeps and automatic documentation of your query in rich text and markdown. Plus significantly faster across the board.',
    },
    { date: '2026-11-12', doc: '/docs/salesforce/data-360/config/credit-consumption-alerts/' },
    {
        date: '2026-11-11',
        kind: 'App',
        title: 'Soar 1.0',
        url: '/soar/',
        description: 'New app. Bodyweight workouts on iPhone and Apple Watch that plan every set for you, so all you have to do is start. Six exercises to pick from: push-ups, pull-ups, dips, squats, lunges and plank, with knee push-ups, inverted rows and bench dips to start on until you can do the full ones.',
    },
    {
        date: '2026-11-09',
        kind: 'App',
        title: 'Diagramforce 1.27',
        url: '/diagramforce/',
        description: 'Free Salesforce diagramming in your browser, plus a Claude skill that turns your org\'s metadata into editable diagrams. New: Venn diagrams that show which rows a SQL join returns, multiple improvements to complex diagram readability, and Claude skill enhancements worth updating to.',
    },
    {
        date: '2026-10-28',
        kind: 'App',
        title: 'Slot 1.7',
        url: '/slot/',
        description: 'Slot works with all your Google and Microsoft accounts in one place. New: meeting and document links from any app open as the right account, idle tabs give their memory back, and Diagramforce\'s Google Drive file picker works inside Slot on macOS 27.2.',
    },
    { date: '2026-10-21', doc: '/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/' },
    { date: '2026-10-12', doc: '/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/' },
    { date: '2026-10-10', doc: '/docs/salesforce/marketing-cloud-engagement/sql/sql-json-functions/' },
    { date: '2026-09-25', doc: '/docs/salesforce/marketing-cloud-engagement/config/mobile-push-data-views/' },
    {
        date: '2026-09-04',
        kind: 'App',
        title: 'Shelf 1.0',
        url: '/shelf/',
        description: 'New app. The small things you keep retyping, encrypted on your device, synced through iCloud, one tap from your clipboard.',
    },
    { date: '2026-08-07', doc: '/docs/salesforce/marketing-cloud/config/business-units/' },
    { date: '2026-07-18', doc: '/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/' },
    { date: '2026-07-08', doc: '/docs/salesforce/marketing-cloud-personalization/serverside-code-properties/' },
    { date: '2026-02-16', doc: '/docs/salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-all-contacts/' },
];
