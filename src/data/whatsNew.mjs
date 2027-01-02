/**
 * What's new: the newest things on the site, hand-curated. One list for
 * four places, so they cannot disagree:
 * - the homepage panel (src/pages/index.js), which shows the newest six with
 *   the newest release of at most two apps, so a run of app releases cannot
 *   push the docs out,
 * - the What's new page (src/pages/whats-new.js), which shows every article
 *   and the newest release of each app,
 * - the RSS and Atom feeds, which carry every article and every release but
 *   the ones marked history,
 * - each app's page, whose Recent releases list shows its newest two
 *   releases and the rest behind a button, and whose first screen and
 *   structured data name the newest one's version and date (RecentReleases
 *   and LiveVersion in src/components/AppPage.jsx).
 * plugins/whats-new-feed reads this file and prepares the rows for all four.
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
 * An app release: { date, kind: 'App', app, version, summary, notes }
 *   date is the day the release reached users: the day the App Store showed
 *   it, or the day the web app served it. app is the app's title in
 *   src/data/apps.js, and version the release's major and minor number
 *   ('1.8'). Patch releases get no entry, and a third number fails the
 *   build. The row's title is the two together ("Slot 1.8").
 *   summary says in one or two sentences what the release brought, written
 *   to follow "New: ". notes are a few short lines with the detail. Both come
 *   from the release history in the app's own knowledge folder: Diagramforce
 *   Documentation/reference/releases.md, Slot Documentation/backlog/releases.md,
 *   Shelf and Soar Documentation/releases.md, Strum and SQL Studio
 *   CHANGELOG.md.
 *   Open a summary with the app's name and "now" ("Slot now offers..."): the
 *   homepage, the What's new page and the feeds show it that way, and the
 *   app's own page drops those words, as the heading above them names the app.
 *   A summary or a note may link to another app's page or to an article, as
 *   [text](/path/). The app's page, its Markdown copy and a feed's notes show
 *   the link, and the rows show its text only.
 *   What the app is, the intro, is not written here: it is the app's pitch in
 *   src/data/apps.js, written once. The homepage and the What's new page show
 *   the intro, then "New: " and the summary. The feeds add the notes, as a
 *   feed entry is read without the site around it. The app's own page shows
 *   the summary and the notes without the intro.
 *   Keep old releases here: the feeds and the app pages list them.
 *   history: true marks a release written in afterwards, for the app's own
 *   page only: it never shows on the homepage or the What's new page, and
 *   never goes into the feeds. Write a new release without it. Every minor
 *   release since each app's launch is here. Diagramforce has no 1.1: its
 *   GitHub releases go from 1.0 to 1.2. Strum's changelog skips 1.1, 1.3 and
 *   1.4 and says little of 1.2, so their notes come from the commits between
 *   the version changes in its project file, and Diagramforce 1.8, which has
 *   no GitHub release, from the public repo's commits. Strum's dates are the App Store's Ready for Distribution dates,
 *   and Diagramforce's up to 1.17 the dates of its GitHub releases
 *   (MateuszDabrowski/diagramforce).
 *   Notes are for the people who use the app: say what they can now do, in
 *   their words, with no internals and as few technical terms as the app
 *   allows (the author, 14 December 2026). They name what is new, not the bugs
 *   that were fixed: those stay in the app's own release history (the author,
 *   15 December 2026).
 *
 * This file is .mjs so that Node can load it as it is. It must not import
 * anything.
 */
export const whatsNew = [
    {
        date: '2027-01-02',
        kind: 'App',
        app: 'Strum',
        version: '1.13',
        summary: 'Strum now opens Guitar Pro files, and has a new tuner and Train, a mode for practice beside Edit and Read.',
        notes: [
            'Files from Guitar Pro 7 and 8 become Strum songs, with their chords, fingering and repeats.',
            'The tuner shows how far off each string is, which way to turn, and which strings are done.',
            'In Train, Speed up repeats a passage, a little faster each time.',
            'Turn your iPhone on its side, and the score gets much more width.',
            'iPhone Duo has new layouts: folded, open, and half open on a table.',
            'Drag songs from one folder to another, on iOS 27, iPadOS 27 and macOS 27.',
        ],
    },
    { date: '2026-12-31', doc: '/docs/salesforce/data-360/config/credit-consumption/' },
    {
        date: '2026-12-29',
        kind: 'App',
        app: 'Sonor',
        version: '1.0',
        summary: 'Sonor is out on the App Store for iPhone. Play your recorder, whistle or double flute, see how steady each note is, and know what to practise next.',
        notes: [
            'Play long notes, short notes or both. Sonor names each note and draws its pitch while you hold it.',
            'Every note gets its own chart, so you can see which ones get steadier over the weeks.',
            'Starter songs for recorder, whistle and double flute show the holes to cover above the notes.',
        ],
    },
    {
        date: '2026-12-29',
        kind: 'App',
        app: 'Soar',
        version: '1.1',
        summary: 'Soar now makes full use of iPhone Duo, folded, unfolded and turned on its side. On every iPhone, your workout is easier to follow, and one button logs the set.',
        notes: [
            'Unfold your iPhone Duo to see your workout beside today\'s list.',
            'Fold it and turn it on its side to read the numbers from the floor.',
            'Open a finished test to see your level and your next medal.',
            'Got a number wrong? Tap the day in the Calendar and fix it.',
            'Export everything you\'ve logged from Settings.',
            'Read your rest timer at a glance on Apple Watch.',
            'Apple Health shows how long you actually trained.',
        ],
    },
    {
        date: '2026-12-24',
        kind: 'App',
        app: 'Shelf',
        version: '1.3',
        summary: 'Shelf now keeps deleted stuff in Recently Deleted for 30 days, can delete stuff the day after its last day, and opens a code from Control Center, the Lock Screen or the Action button.',
        notes: [
            'Restore deleted stuff, or delete it for good, from Settings › Data on iPhone and iPad, and from the File menu or Settings › Data on the Mac.',
            'Switch on Delete After Last Day under Expiry when you edit stuff. Shelf deletes it the day after its last day, never on the day itself, and it waits in Recently Deleted.',
            'Add the Show Code control, pick a voucher or a pass, and one press opens its code, ready for the scanner.',
            'On iPad, a code or a value opens beside the list, as on an unfolded iPhone Duo.',
        ],
    },
    {
        date: '2026-12-11',
        kind: 'App',
        app: 'Slot',
        version: '1.8',
        summary: 'Slot now offers to format Markdown pasted into emails and messages, alerts you on the rail and with a notification about new Google Chat messages, automatically tags new favourites, and supports pinch to zoom on all apps.',
        notes: [
            'Press ⌘V on Markdown from an AI tool or a notes app, and Slot asks whether to paste it as headings, lists and tables. Edit > Paste Markdown as Formatted Text (⌃⌘V) does it at once.',
            'When a Bluetooth microphone does not start in a Teams call, Slot offers to rejoin with another one.',
            'Pasting text in another font or size asks first too, so it can match the rest of your message.',
        ],
    },
    {
        date: '2026-12-09',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.30',
        summary: 'Diagramforce now draws Data 360 semantic models and their metrics, lets you plan a Gantt chart in days instead of dates, and shows Venns for UNION, INTERSECT and EXCEPT. The release also brings over a dozen smaller improvements and fixes.',
        notes: [
            'Draw a semantic model as a data model, or trace each metric back to the fields it uses.',
            'Plan a Gantt chart in Day 1, Week 1 or Month 1 when the project has no start date yet.',
            'Paste a query that combines tables with [UNION, INTERSECT or EXCEPT](/docs/salesforce/marketing-cloud-engagement/sql/sql-join/#union), and the Venn draws one circle for each table.',
        ],
    },
    {
        date: '2026-12-04',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.29',
        summary: 'Diagramforce now lets you comment on any diagram, draws a timeline of when a new Data 360 record is usable, and imports Agentforce agents, SQL queries and Data 360 calculated insights. Its menus are reworked too.',
        notes: [
            'Right-click a shape or a line and choose Add comment. View > All Comments takes you through every thread.',
            'The Data 360 timeline shows, hour by hour, when a new record is ready to use in your org.',
            'Each Agentforce agent you pick becomes a map of its topics and the actions they run.',
        ],
    },
    {
        date: '2026-11-30',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.28',
        summary: 'Diagramforce now draws your Salesforce objects, Data 360 data model objects, batch data transforms or context definitions from one paste, and lets you embed any diagram in Notion, Confluence, SharePoint or your own site. The Claude plugin installs from its own marketplace.',
        notes: [
            'Paste one query result, and your Salesforce objects become a data model with their keys, their top 25 fields or all of them.',
            'Share gives you an embed code for a read-only view, and a diagram you share from Google Drive can stay up to date wherever it is embedded.',
            'To install the plugin, add the marketplace [MateuszDabrowski/claude](https://github.com/MateuszDabrowski/claude) in Claude and install Diagramforce.',
        ],
    },
    { date: '2026-11-27', doc: '/docs/salesforce/data-360/config/licensing/' },
    {
        date: '2026-11-21',
        kind: 'App',
        app: 'Shelf',
        version: '1.2',
        summary: 'Shelf now gathers the stuff that runs out within three days in an Expiring section, has a shorter long-press menu and supports iPhone Duo. Arrival reminders also show the door code in their title.',
        notes: [
            'The Expiring section sits at the top of the list on iPhone and iPad, and at the top of the menu bar panel and the main window on the Mac.',
            'Copy, Share and Edit are one row of buttons in the long-press menu, and the Mac\'s right-click menu puts Show Code first.',
            'On an unfolded iPhone Duo, folders show next to your stuff, and a code opens beside the list.',
        ],
    },
    {
        date: '2026-11-19',
        kind: 'App',
        app: 'Strum',
        version: '1.12',
        summary: 'Strum now lets you write grace notes, swing, accents, staccato and 1st and 2nd endings, and set a tempo for each section. It also has a layout made for iPhone Duo.',
        notes: [
            'Swing a whole song or one section, from the Feel button beside the strum pattern.',
            'A bracket marks 1st and 2nd endings above the bars, and playback skips each ending on the pass it does not play.',
            'On an unfolded iPhone Duo, the library sits beside the song, as on iPad.',
            'Choose which rows show in one song, like the lyrics where the words matter.',
        ],
    },
    {
        date: '2026-11-19',
        kind: 'App',
        app: 'Shelf',
        version: '1.1',
        history: true,
        summary: 'Shelf now shows vouchers, tickets and loyalty cards as QR codes or barcodes, reminds you before stuff expires and puts the stuff near you first.',
        notes: [
            'Scan a code with the camera, read it from a screenshot or a photo, or type its number. Apple Watch shows it full screen.',
            'Save where stuff belongs, like the door a code opens, and turn on a reminder that shows the code when you arrive.',
            'On the Mac, ⇧⌘V saves what you just copied, and codes, expiry dates and places work there too.',
        ],
    },
    {
        date: '2026-11-15',
        kind: 'App',
        app: 'SQL Studio',
        version: '1.5',
        summary: 'SQL Studio now shows which rows a JOIN returns in a Venn and which dates a condition keeps on a timeline, and documents your query for you in rich text and Markdown. It also runs significantly faster across the board.',
        notes: [
            'Hover over a [JOIN](/docs/salesforce/marketing-cloud-engagement/sql/sql-join/) to see its Venn.',
            'Document turns your query into a write-up ready for Confluence, Jira or Markdown.',
            'To update, paste the new Frontend, Backend and Cloud Page.',
        ],
    },
    { date: '2026-11-12', doc: '/docs/salesforce/data-360/config/credit-consumption-alerts/' },
    {
        date: '2026-11-11',
        kind: 'App',
        app: 'Soar',
        version: '1.0',
        summary: 'Soar is out on the App Store, with six exercises to pick from (push-ups, pull-ups, dips, squats, lunges and plank). All you have to do is start.',
        notes: [
            'Start on knee push-ups, inverted rows or bench dips until you can do the full ones.',
            'Every two weeks a workout becomes a one-set test, and Soar plans the next two weeks from your result.',
            'Train from your Apple Watch, with a rep counter and a rest timer on your wrist, and save workouts to Apple Health if you want.',
        ],
    },
    {
        date: '2026-11-11',
        kind: 'App',
        app: 'Strum',
        version: '1.11',
        history: true,
        summary: 'Strum now knows dozens more chords for ukulele, baritone and guitar.',
        notes: [
            'Sixths and add9 chords cover all twelve roots, on ukulele, baritone and guitar.',
            'Minors, 7ths and major 7ths cover the sharp and flat roots too, like C♯m and E♭maj7.',
            'Ukuleles also get power chords and richer shapes, like maj9, m9 and m11.',
        ],
    },
    {
        date: '2026-11-09',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.27',
        summary: 'Diagramforce now draws Venn diagrams that show which rows a SQL join returns and makes complex diagrams easier to read. The Claude skill got enhancements worth updating to.',
        notes: [
            'Add a Venn diagram and light up the rows a [SQL join](/docs/salesforce/marketing-cloud-engagement/sql/sql-join/) returns.',
            'Line labels move to a clear spot on their own, and Auto Layout puts the most connected object in the middle of a data model.',
            'Diagrams Claude draws come out tidier, and Salesforce Flows convert with fewer gaps.',
        ],
    },
    {
        date: '2026-10-28',
        kind: 'App',
        app: 'Slot',
        version: '1.7',
        summary: 'Slot now opens a meeting or document link from another app as the right account, through Services or ⌘⇧O, and frees the memory of idle tabs. [Diagramforce](/diagramforce/)\'s Google Drive file picker also works inside Slot on macOS 27.2.',
        notes: [
            'The menu bar keeps a meeting for five minutes after it starts, so you can still join with one click.',
            'A microphone that does not start turns its icon amber, with a Rejoin button to fix it.',
            'Tabs you have not looked at for an hour close on their own, and Free Memory on an account\'s menu closes its pages until you open it again.',
        ],
    },
    {
        date: '2026-10-25',
        kind: 'App',
        app: 'Strum',
        version: '1.10',
        history: true,
        summary: 'Strum now lets you enter a song beat by beat, open .strum files from anywhere, sort your library and copy a song into another tuning.',
        notes: [
            'Next saves the beat and opens the next one, and on the song\'s last beat a + adds a measure.',
            'A song sent by Mail, Messages or AirDrop, or saved in Files, opens in Strum.',
            'Sort each folder by title, artist or last edit, or drag songs into your own order, like a gig\'s setlist.',
        ],
    },
    { date: '2026-10-21', doc: '/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/' },
    {
        date: '2026-10-16',
        kind: 'App',
        app: 'SQL Studio',
        version: '1.4',
        history: true,
        summary: 'SQL Studio now opens your query in [Diagramforce](/diagramforce/) as a data model or as lineage, and its checks are tested on a real Marketing Cloud Engagement account.',
        notes: [
            '24 new checks warn you about queries that would fail, before you run them.',
            'Saving a query with an error asks first, so an automation does not fail on it later.',
            'Only names and expressions from your query go to Diagramforce, never a row of your data.',
        ],
    },
    {
        date: '2026-10-16',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.26',
        history: true,
        summary: 'Diagramforce now draws lines that are easier to follow, tidies more of a diagram with Auto Layout and maps fields through any data pipeline.',
        notes: [
            'Lines leaving one shape share a path and split near their targets, and lines of different colours never run on top of each other.',
            'Shapes with no lines line up in a grid beside the rest.',
            'A reminder tells you when a diagram lives only in this browser, which can clear it after a few weeks.',
        ],
    },
    {
        date: '2026-10-13',
        kind: 'App',
        app: 'SQL Studio',
        version: '1.3',
        history: true,
        summary: 'SQL Studio now saves into a Data Extension you already have, keeps several queries in one tab and catches more mistakes before you click Run.',
        notes: [
            'Save to DE can add to its rows, update them or replace them.',
            'Most of the new checks come with a one-click fix.',
            'Select one query in a tab, and Run runs only that one.',
        ],
    },
    { date: '2026-10-12', doc: '/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/' },
    { date: '2026-10-10', doc: '/docs/salesforce/marketing-cloud-engagement/sql/sql-json-functions/' },
    {
        date: '2026-10-10',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.25',
        history: true,
        summary: 'Diagramforce now draws Flows with the new steps of Salesforce\'s Winter \'27 release, and turns your role hierarchy into an org chart.',
        notes: [
            'The Claude skill saves a diagram as an image for you.',
            'Export the steps of a Flow to a spreadsheet.',
            'Load can replace the diagram you have open.',
        ],
    },
    {
        date: '2026-10-09',
        kind: 'App',
        app: 'SQL Studio',
        version: '1.2',
        history: true,
        summary: 'SQL Studio now saves your results to a new Data Extension, writes a whole join for you and shares snippets with your team.',
        notes: [
            'Save to DE creates the Data Extension with your own login and moves the rows into it.',
            'Join to the query, in the sidebar, writes a table\'s whole join into your query.',
            'Snippets keep named pieces of SQL for everyone in your Business Unit.',
        ],
    },
    {
        date: '2026-10-05',
        kind: 'App',
        app: 'SQL Studio',
        version: '1.1',
        history: true,
        summary: 'SQL Studio now works in child Business Units, shows your Data Extensions in their folders and suggests the joins you need.',
        notes: [
            'In a child Business Unit, the sidebar lists the parent\'s shared and synchronized Data Extensions.',
            'Data Extensions sit in the same folders as in Contact Builder.',
            'Hover over a Data Extension to see its description and what it sends by.',
        ],
    },
    {
        date: '2026-10-04',
        kind: 'App',
        app: 'Strum',
        version: '1.9',
        history: true,
        summary: 'Strum now carries a note over the barline, updates your songs when you edit a custom chord, and lets you edit beats with VoiceOver.',
        notes: [
            'A note that rings to the end of a bar carries on into the next one, when you play the song and on the staff.',
            'Tap a song in a custom chord\'s Used in list to open it.',
            'Deleting a folder asks first, and says how many songs it would move to Deleted.',
        ],
    },
    {
        date: '2026-09-29',
        kind: 'App',
        app: 'SQL Studio',
        version: '1.0',
        history: true,
        summary: 'SQL Studio is out, free and open source, and runs inside your own Marketing Cloud Engagement account.',
        notes: [
            'Four query tabs, each with its own results, kept in your browser.',
            'Validate uses Marketing Cloud Engagement\'s own check, so what passes here passes in Automation Studio.',
            'Export every row to CSV, or save the query as a Query Activity.',
        ],
    },
    { date: '2026-09-25', doc: '/docs/salesforce/marketing-cloud-engagement/config/mobile-push-data-views/' },
    {
        date: '2026-09-23',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.24',
        history: true,
        summary: 'Diagramforce now opens inside the [Slot](/slot/) Mac app and from Google Drive, shows a diagram full screen and lists a data model\'s relationships as a table.',
        notes: [
            'Right-click a Diagramforce file in Google Drive to open it.',
            'View > Present, or Ctrl+Enter (⌘Enter on a Mac), shows one diagram full screen.',
            'The Claude skill checks its diagrams more carefully before it hands them over.',
        ],
    },
    {
        date: '2026-09-22',
        kind: 'App',
        app: 'Slot',
        version: '1.6',
        history: true,
        summary: 'Slot now lets you draw over the page you share, hides your name and picture from the audience with one switch, and adds [Diagramforce](/diagramforce/) as a tab for Google accounts.',
        notes: [
            'Draw with a pen, a highlighter, boxes, arrows and numbered markers for the people watching your share.',
            'Each account remembers the tab you used, and Slot Notes open on the note you last had open in that account.',
            'Right-click the Calendar tab for its Day, Week, Month or Schedule view.',
        ],
    },
    {
        date: '2026-09-13',
        kind: 'App',
        app: 'Slot',
        version: '1.5',
        history: true,
        summary: 'Slot now shows each meeting in the time zones you work with, and its details when you hover over it.',
        notes: [
            'Pick the time zones you track in Settings > Time, for one account or for all of them.',
            'Right-click the Google Drive tab to start a blank document, spreadsheet or presentation in that account.',
            'A find box searches the text of the page you are on.',
        ],
    },
    {
        date: '2026-09-09',
        kind: 'App',
        app: 'Shelf',
        version: '1.0',
        summary: 'Shelf is out on the App Store for iPhone, iPad, Mac and Apple Watch.',
        notes: [
            'Keep the text you retype often, like door codes, addresses, IBANs, prompts and code, and copy it with one tap.',
            'Every value is encrypted on your device before it syncs through your own iCloud.',
        ],
    },
    {
        date: '2026-09-04',
        kind: 'App',
        app: 'Slot',
        version: '1.4',
        history: true,
        summary: 'Slot now shows today\'s date, your next meeting and the state of your microphone and camera in the menu bar.',
        notes: [
            'In the hour before a meeting, the menu bar counts down to it. Click it for the agenda.',
            'Right-click it to mute your microphone or camera, or to open a favourite.',
            'A timer counts up, or down to the end of your meeting.',
        ],
    },
    {
        date: '2026-08-31',
        kind: 'App',
        app: 'Slot',
        version: '1.3',
        history: true,
        summary: 'Slot now keeps notes per account, hides the windows you choose while you share your screen, and mutes your microphone and camera from any screen.',
        notes: [
            'Keep up to four notes, shared by all your accounts or kept for one.',
            'While you share your screen, hide the main window, show one account only or hide every window.',
            '⌃⌘M mutes your microphone and ⌃⌘E your camera.',
        ],
    },
    {
        date: '2026-08-27',
        kind: 'App',
        app: 'Slot',
        version: '1.2',
        history: true,
        summary: 'Slot now keeps favourite files from every account in one list, opens a meeting in the account it was sent to, and lets you mark days you are away.',
        notes: [
            'Keep any Drive, Docs or Office file in one list, with your own names and tags.',
            'A Teams meeting sent to your Google account, or a Meet link sent to Outlook, opens in Slot in the account you read it in.',
            'Mark a day or a week as limited availability or travel, and repeat it every week or every few weeks.',
        ],
    },
    {
        date: '2026-08-24',
        kind: 'App',
        app: 'Slot',
        version: '1.1',
        history: true,
        summary: 'Slot now gives you quick notes and an agenda for today, tomorrow or the whole month, one click from any window.',
        notes: [
            'Three tabs hold your to-dos, meeting notes and personal notes, and they stay on your Mac.',
            'Click empty time in the day view to create a meeting in the account you pick.',
        ],
    },
    {
        date: '2026-08-24',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.23',
        history: true,
        summary: 'Diagramforce now lines up the lanes of a process diagram in one click and keeps a frame at the size you give it.',
        notes: [
            'Right-click a container and choose Match Container Height to give every lane the same top and height.',
            'Resize a frame yourself and it keeps that size, until you turn Auto size on again.',
            'Rename a tab from its menu.',
        ],
    },
    {
        date: '2026-08-19',
        kind: 'App',
        app: 'Slot',
        version: '1.0',
        history: true,
        summary: 'Slot is out on the Mac App Store.',
        notes: [
            'Add your Gmail and Outlook accounts, each kept apart, with unread counts and notifications that name the sender.',
            'One agenda shows today\'s meetings from every account on one timeline.',
            'Going back to an account you used in the last hour is instant.',
        ],
    },
    { date: '2026-08-07', doc: '/docs/salesforce/marketing-cloud/config/business-units/' },
    {
        date: '2026-08-03',
        kind: 'App',
        app: 'Strum',
        version: '1.8',
        history: true,
        summary: 'Strum now plays a song with a capo at its real pitch and lets you set the tuner\'s concert pitch.',
        notes: [
            'With a capo, the tab keeps showing the frets you hold, and the chords keep their usual names.',
            'Pick the tuner\'s reference pitch, like 442 Hz for an ensemble or 415 Hz for a baroque group.',
            'The baritone ukulele gets the six chords it was missing.',
        ],
    },
    {
        date: '2026-08-02',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.22',
        history: true,
        summary: 'Diagramforce now draws your own org\'s Salesforce objects, Data 360 mappings, data graphs and Flows.',
        notes: [
            'Name the objects, and the Claude skill reads them from your org and drafts the data model.',
            'A Data 360 mapping shows every field on its way from the data stream to the data model object.',
            'Drop a diagram file anywhere on the window to open it.',
        ],
    },
    {
        date: '2026-07-28',
        kind: 'App',
        app: 'Strum',
        version: '1.7',
        history: true,
        summary: 'Strum now plays your songs on real recorded instruments, and adds an electric guitar and two more guitar tunings.',
        notes: [
            'The ukulele you hear was recorded for Strum, note by note, on a real instrument.',
            'Guitars get E♭ Standard and Drop C tunings.',
            'Make a custom tuning while you start a new song.',
        ],
    },
    {
        date: '2026-07-26',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.21',
        history: true,
        summary: 'Diagramforce moves to diagramforce.com, turns a real Salesforce Flow into a diagram and gets a free Claude skill.',
        notes: [
            'The old address redirects, shared links keep working, and diagrams saved in your browser come across with one click.',
            'Drop a Flow file into Load, and it becomes a diagram in your browser, with nothing uploaded.',
            'The Claude skill builds a diagram for you, or rebuilds one from a screenshot.',
        ],
    },
    {
        date: '2026-07-19',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.20',
        history: true,
        summary: 'Diagramforce now gives Salesforce Flows a diagram type of their own, and adds seven official templates and ready-made objects.',
        notes: [
            'Flow lines show what they are, like a decision\'s outcome or an error path in red.',
            'Templates cover [Marketing Cloud Engagement Data Views](/docs/salesforce/marketing-cloud-engagement/config/system-data-views/), Marketing Cloud Next mappings and a Data 360 contact mapping.',
            'Fields show their labels first, and View > API Names shows the API names.',
        ],
    },
    { date: '2026-07-18', doc: '/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/' },
    { date: '2026-07-08', doc: '/docs/salesforce/marketing-cloud-personalization/serverside-code-properties/' },
    {
        date: '2026-06-30',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.19',
        history: true,
        summary: 'Diagramforce now starts a diagram from a template, compares two versions of a diagram and copies a table as Markdown.',
        notes: [
            'Compare a diagram with another tab or an older Drive version, with what was added, changed and removed in colour.',
            'Copy as Markdown puts a table on your clipboard for Confluence, Jira, Notion or GitHub.',
            'Double-click a data object to edit its fields in a table.',
        ],
    },
    {
        date: '2026-06-27',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.18',
        history: true,
        summary: 'Diagramforce now plans projects on a full Gantt chart, adds new shapes and copies your selection as a picture.',
        notes: [
            'Drag a Gantt bar to reschedule it, and link tasks with arrows.',
            'Table, Legend and Pill shapes work in every diagram type.',
            'Right-click a selection or use the copy shortcut, then paste the picture anywhere.',
        ],
    },
    {
        date: '2026-06-27',
        kind: 'App',
        app: 'Strum',
        version: '1.6',
        history: true,
        summary: 'Strum now lets you make your own tunings, adds Drop D for guitar and has a redesigned Settings.',
        notes: [
            'Create a tuning with any notes, and tune each string by ear with the microphone.',
            'Drop D comes with its own set of 37 chords.',
            'A song you share carries its custom tunings with it.',
        ],
    },
    {
        date: '2026-06-26',
        kind: 'App',
        app: 'Strum',
        version: '1.5',
        history: true,
        summary: 'Strum now sounds more like a real player, lets you rearrange beats by dragging them and opens the links in your song notes.',
        notes: [
            'Down strums carry the accent, up strums are lighter, and each strum sweeps across the strings as a hand does.',
            'Rearrange lets you drag beats around a measure, a section or the whole song.',
            'Links in a song\'s notes, like a YouTube lesson, open with a tap.',
            'A muted strum, the chuck, now has a sound of its own, so a pattern keeps its backbeat.',
        ],
    },
    {
        date: '2026-06-21',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.17',
        history: true,
        summary: 'Diagramforce now saves your diagrams to your own Google Drive if you want, and has a refreshed look.',
        notes: [
            'Connect your Drive to save every diagram and open it on any device.',
            'Share a diagram as a view-only or editable link, and go back to an earlier version.',
            'Everything still runs in your browser, and nothing leaves it unless you connect your Drive.',
        ],
    },
    {
        date: '2026-06-11',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.16',
        history: true,
        summary: 'Diagramforce now sorts your tabs into named, coloured groups and lets you edit fields in a table.',
        notes: [
            'Drag tabs in and out of groups, and export or import a whole group as one file.',
            'A data model\'s Table view lists every field and exports it to CSV.',
            'Edit names, types, keys and lengths in the table, and undo it all in one step.',
            'Hover over a line or its label to highlight both.',
        ],
    },
    {
        date: '2026-06-07',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.15',
        history: true,
        summary: 'Diagramforce now maps Data 360 data from source to activation with a new Data Mapping diagram.',
        notes: [
            'Lay out each step from source through data lake and data model objects to activations, with the type of every field mapping.',
            'Turn a data model into a data mapping in one click, and select a field to trace its whole path.',
            'Edit fields in a table, and import or export them as CSV.',
            'A guided tour helps on the first visit, and you can move around the canvas with the keyboard.',
        ],
    },
    {
        date: '2026-06-01',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.14',
        history: true,
        summary: 'Diagramforce now rotates text, Line shapes and annotations, and puts a caption on a Line shape.',
        notes: [
            'Type an angle, or turn a shape by 90 degrees with one click.',
            'Drop a shape just outside a container\'s edge, and it still lands inside, with an outline showing where.',
            'An annotation\'s text stays level however you turn its bracket.',
        ],
    },
    {
        date: '2026-05-30',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.13',
        history: true,
        summary: 'Diagramforce now saves your own templates and backs up all your work to one file.',
        notes: [
            'Save any group of shapes and lines as a named template, and drag it back from the stencil.',
            'Export your open tabs, saved diagrams and templates to one backup file.',
            'Importing a backup skips exact copies and renames clashes, so nothing is overwritten.',
            'Diagramforce reminds you from time to time to export a backup.',
        ],
    },
    {
        date: '2026-05-29',
        kind: 'App',
        app: 'Strum',
        version: '1.4',
        history: true,
        summary: 'Strum now marks hammer-ons, pull-offs, slides, vibrato and harmonics, shows the whole chord on the staff and lets you pick the metronome\'s sound.',
        notes: [
            'Mark each string on its own in the beat editor.',
            'Halve or double the metronome\'s tempo with one tap.',
            'View options set the zoom and what shows, separately on each of your devices.',
            'The screen stays awake while the metronome or the tuner runs.',
        ],
    },
    {
        date: '2026-05-28',
        kind: 'App',
        app: 'Strum',
        version: '1.3',
        history: true,
        summary: 'Strum now trains your rhythm by muting bars for you, and adds a chord library and a steadier tuner.',
        notes: [
            'Rhythm training plays a few bars and mutes the next ones, so you keep the time yourself.',
            'Look up a chord, tune up or start the metronome from the library, without opening a song.',
            'The tuner ignores background noise, and its needle moves only when a note holds steady.',
        ],
    },
    {
        date: '2026-05-25',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.12',
        history: true,
        summary: 'Diagramforce now formats text in labels and draws crowded lines more clearly.',
        notes: [
            'Use bold, italic, strikethrough and code in labels, notes and annotations, and in exports too.',
            'Where two lines cross without joining, a small bridge shows they are separate.',
            'Save up to 12 colours as swatches under every colour picker.',
            'Install Diagramforce as an app and use it fully offline.',
        ],
    },
    {
        date: '2026-05-12',
        kind: 'App',
        app: 'Strum',
        version: '1.2',
        history: true,
        summary: 'Strum now sets the tempo as you tap it, ties a note that crosses a beat, and shares your own chords between high-G and low-G ukuleles.',
        notes: [
            'The baritone ukulele gets sus, diminished and augmented chords from A to G.',
            'Start a custom chord from any chord in the library, picked from its diagram.',
            'Notes fade out as they do on a real instrument.',
        ],
    },
    {
        date: '2026-05-11',
        kind: 'App',
        app: 'Strum',
        version: '1.1',
        history: true,
        summary: 'Strum now opens with a guided tour, lets you reorder beats and fill a whole measure at once, and adds the baritone ukulele.',
        notes: [
            'Choose the instrument, tuning and time signature when you start a song, and keep your notes with it.',
            'Write rests and muted strings, shorten a bar for a pickup, and count 6/8 as 1 2 3 4 5 6.',
            'Every tuning has majors, minors and 7ths from A to G in its chord library.',
            'Duplicate a song, give your folders a colour and empty the Trash with one button.',
        ],
    },
    {
        date: '2026-05-08',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.11',
        history: true,
        summary: 'Diagramforce now works offline after your first visit, and containers grow and shrink to fit what is inside them.',
        notes: [
            'A shape stays inside its container when you turn it into another kind of shape.',
            'Distributed Connectors spreads lines that meet at one point along the edge.',
            'Shift-click selects several shapes.',
            'Diagrams saved in your browser now keep for 90 days, up from 30.',
        ],
    },
    {
        date: '2026-05-06',
        kind: 'App',
        app: 'Strum',
        version: '1.0',
        history: true,
        summary: 'Strum is out on the App Store, for writing ukulele and guitar tabs on iPad, iPhone and Mac.',
        notes: [
            'Write a song with staff, chords, tab, strum and lyrics rows, and turn each one on or off.',
            'Name the sections of a song, repeat them and pick strum patterns from a library.',
            'Tune up with the built-in tuner, play the song back with a metronome, and sync it to your other devices through iCloud.',
        ],
    },
    {
        date: '2026-05-03',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.10',
        history: true,
        summary: 'Diagramforce now builds RACI charts into org charts and lets you add your own details to person cards.',
        notes: [
            'A Task shape holds a task and the people and teams who work on it.',
            'Person and team cards carry R, A, C and I badges, and tags.',
            'Add your own label and value rows to a person card, in the order you want.',
            'Mark a card as vacant for an open position.',
        ],
    },
    {
        date: '2026-05-03',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.9',
        history: true,
        summary: 'Diagramforce now lets you add pictures to any diagram.',
        notes: [
            'Drop an Image shape and pick a PNG, JPEG, WebP or GIF file of up to 10 MB.',
            'Large pictures shrink on their own, so saves and exports stay small.',
            'Replace a picture in place, and give it a border and rounded corners.',
        ],
    },
    {
        date: '2026-04-24',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.8',
        history: true,
        summary: 'Diagramforce now lays out sequence diagrams in one click, closes several tabs at once and takes a diagram pasted as text.',
        notes: [
            'Paste a diagram\'s JSON or a Mermaid diagram straight into Load, with no file to save first.',
            'Save a diagram as a WebP picture, with or without a transparent background.',
            'Share links are shorter, and a broken link explains what went wrong.',
        ],
    },
    {
        date: '2026-04-20',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.7',
        history: true,
        summary: 'Diagramforce now lets you add clickable links to a diagram and works better on touch screens.',
        notes: [
            'A Link shape shows a label and opens its address in a new tab.',
            'Double-click a line\'s label to edit it in place.',
            'On a touch screen, a long press opens the menu for the selected shape or drags a shape from the stencil.',
        ],
    },
    {
        date: '2026-04-20',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.6',
        history: true,
        summary: 'Diagramforce now draws sequence diagrams, which show how systems talk to each other, message by message.',
        notes: [
            'Participants come in colours for generic, Salesforce, API and external systems, each with a lifeline.',
            'Add activation bars, and frames for loops, alternatives, options, breaks and parallel steps.',
            'A reply drawn back to the sender turns into a dashed line on its own.',
            'Mermaid import reads sequence diagrams too.',
        ],
    },
    {
        date: '2026-04-19',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.5',
        history: true,
        summary: 'Diagramforce now copies a shape together with its lines, and can show only the key fields of a data model.',
        notes: [
            'Clone with Connectors copies a shape with its lines, attached to the same neighbours or left loose.',
            'Duplicating a selection also copies the lines between the selected shapes.',
            'Show Key Fields Only shrinks each object to its primary and foreign keys.',
        ],
    },
    {
        date: '2026-04-16',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.4',
        history: true,
        summary: 'Diagramforce now edits labels right on the canvas, animates lines and exports animated GIFs.',
        notes: [
            'Double-click any label to edit it in place, over up to four lines.',
            'Turn on Animate Connectors, and the export becomes a GIF of the moving lines.',
            'A Line shape draws solid, dashed, dotted or broken lines in any colour and thickness.',
            'A link to Diagramforce shows a preview picture when you paste it into a chat or a post.',
        ],
    },
    {
        date: '2026-04-15',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.3',
        history: true,
        summary: 'Diagramforce now imports Mermaid diagrams, in beta, and lays out process diagrams more cleanly.',
        notes: [
            'Mermaid flowcharts and state diagrams become process diagrams, and entity-relationship diagrams become data models.',
            'Auto Layout puts each step closer to the steps it leads to, with fewer crossing lines.',
            'Start, intermediate and end events each get their own colour.',
        ],
    },
    {
        date: '2026-04-11',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.2',
        history: true,
        summary: 'Diagramforce now works on phones and tablets, and tells you when a diagram was saved in an older version.',
        notes: [
            'The phone layout has a menu button, a compact toolbar and touch-friendly placing of shapes.',
            'After a big update, Diagramforce tells you why your last session was reset.',
            'A public description of the diagram format lets an AI assistant draft a diagram for you to import.',
        ],
    },
    {
        date: '2026-04-07',
        kind: 'App',
        app: 'Diagramforce',
        version: '1.0',
        history: true,
        summary: 'Diagramforce is out: a free diagramming tool for Salesforce that runs in your browser, with no account and no server.',
        notes: [
            'Draw architecture diagrams with more than 1,700 Salesforce icons, data models with relationship lines, and process diagrams.',
            'Draw org charts, and plan projects on a Gantt chart with tasks, milestones and dependencies.',
            'Work on several diagrams at once in tabs, in a light or dark theme.',
            'Save diagrams in your browser, export them as a picture, or share one with a link.',
        ],
    },
    { date: '2026-02-16', doc: '/docs/salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-all-contacts/' },
];
