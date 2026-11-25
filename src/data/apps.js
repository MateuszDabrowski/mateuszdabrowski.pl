/**
 * Apps shown on the homepage and on the Apps page (src/pages/apps.mdx).
 *
 * One list for both, so a new app or a changed description lands in both places.
 * Titles are plain strings: they double as image alt text, and a JSX fragment
 * there rendered as "[object Object]".
 *
 * layout: 'row' is the full-width free web tool, 'card' the App Store apps that
 * sit side by side under it on the homepage. category groups the Apps page, and
 * pitch is the one-sentence subtitle it shows under each app's name. description
 * is the short value statement both pages show; features are the Apps page's
 * bullets, each a benefit with the feature behind it. label is the short line
 * under the app's name in the Apps page header, taken from the navbar, and
 * iconUrl the icon beside it. Diagramforce and SQL Studio have no icons of
 * their own yet and share the MD mark; replace it here once they do.
 *
 * A store app without appStoreUrl is not out yet: both pages show "Coming
 * soon to the App Store" where its badge goes. On launch day, add the URL
 * here and uncomment the app's What's new entry in src/pages/index.js.
 *
 * price is a store app's price on the United States App Store, in USD, as
 * checked on 24 November 2026. No page shows it. It goes into the app page's
 * structured data (src/components/StructuredData.jsx), which takes one price
 * in one currency, and other countries have their own (Slot is EUR 2.99 and
 * PLN 14.99). Change it here when it changes in App Store Connect. The free
 * web tools need none: their FREE badge gives a price of 0.
 *
 * The homepage carousel shows card images at 16:10. cardImageUrl replaces
 * imageUrl there. Each App Store app has a *-HomeCard.webp of 1600x1000 for
 * it, in one style: the app's screens on the site blue (#1D73C9), with
 * rounded corners and a navy shadow, and no text in the image. Slot shows its
 * Mac window, Strum its iPad, Shelf two iPhones and two Watches, Soar the
 * same mirrored. imageUrl stays the image of the app's own row elsewhere.
 */
export const apps = [
    {
        title: 'Diagramforce',
        iconUrl: 'img/apps/diagramforce-icon.webp',
        label: 'Diagramming for Trailblazers',
        pitch: 'Free Salesforce diagramming in your browser, plus a Claude skill that turns your org\'s Flows, objects and Data 360 mappings into editable diagrams.',
        category: 'Productivity',
        url: 'https://diagramforce.com',
        githubUrl: 'https://github.com/MateuszDabrowski/diagramforce',
        imageUrl: 'img/article/index-image-tool-diagramforce.webp',
        description: 'Salesforce diagrams are usually drawn by hand and out of date by the next release. Diagramforce is free in your browser with no account to create, and its Claude skill draws your Flows, data model and Data 360 mappings straight from your org\'s metadata.',
        tags: ['Salesforce', 'Diagrams', 'Data 360', 'Claude'],
        platforms: ['Web'],
        cta: 'Open App',
        badge: 'FREE',
        layout: 'row',
        features: [
            'Architecture diagrams, data models, Data 360 field mappings with field-level lineage, Salesforce Flows, processes, sequence diagrams, org charts and Gantt charts in one tool',
            'A Claude skill that converts your org\'s Flows and Data 360 mappings through the Salesforce CLI and validates each diagram so it opens intact',
            '1700+ Salesforce SLDS icons for systems, clouds and integrations',
            'Diagrams stay in your browser or your own Google Drive, and you share them as a link',
        ],
    },
    {
        title: 'SQL Studio',
        iconUrl: 'img/apps/diagramforce-icon.webp',
        label: 'MCE SQL editor in your own account',
        pitch: 'A free, open-source SQL editor for Marketing Cloud Engagement, built as a Cloud Page App that runs inside your own account, with your own login.',
        category: 'Productivity',
        url: '/sql-studio/',
        githubUrl: 'https://github.com/MateuszDabrowski/sqlstudio',
        imageUrl: 'img/apps/sql-studio/hero.webp',
        description: 'Everything you used Query Studio for: run a query into a temporary Data Extension, check the results below your SQL and save it as a Query Activity. And then some: four queries at once, a Venn for every JOIN, a timeline for every date condition and results saved to a new Data Extension.',
        tags: ['MCE', 'SQL', 'Open Source'],
        platforms: ['MCE'],
        cta: 'Get App',
        badge: 'FREE',
        layout: 'row',
        features: [
            'Four query tabs, each on its own Query Activity, so you can run multiple queries at the same time',
            'Autocomplete, one-click joins and a search sidebar for every Data View and Data Extension in your Business Unit, plus snippets shared with your team',
            'Lint rules for what MCE refuses, like an unpaired apostrophe in a comment or a query that opens with a common table expression, most with a one-click fix, and MCE\'s own error messages with an explanation',
            'Paged, sortable results with no row limit, a CSV export of every row, and Save to DE to keep them in a new Data Extension',
        ],
    },
    {
        title: 'Slot',
        iconUrl: 'img/apple/slot/Slot_light.webp',
        label: 'Your inboxes in one app',
        pitch: 'All your Google and Microsoft accounts side by side in one Mac window, with no signing in and out.',
        category: 'Productivity',
        url: '/slot/',
        appStoreUrl: 'https://apps.apple.com/app/id6796483262',
        price: '2.99',
        imageUrl: 'img/apple/slot/Slot-Mac-Card.webp',
        cardImageUrl: 'img/apple/slot/Slot-HomeCard.webp',
        description: 'If you work across several Google and Microsoft accounts, Slot adds the tools that work needs on top: one agenda for every account\'s day, notes that follow you from account to account, and links that open in the right account.',
        tags: ['Gmail', 'Outlook', 'Meet', 'Teams'],
        platforms: ['macOS'],
        layout: 'card',
        features: [
            'Unread counts on the Dock and notifications that name the sender, for every account',
            'Meeting reminders at the lead times you choose, with your next meeting and the mute for your call in the menu bar',
            'Docs, Sheets, Word and Excel in their own windows, drawing over the page while you share your screen, and Diagramforce as an add-on per account',
            'Every account in its own isolated session, enforced by macOS',
        ],
    },
    {
        title: 'Shelf',
        iconUrl: 'img/apple/shelf/Shelf_light.webp',
        label: 'Copy & paste wallet',
        pitch: 'The codes, passes, addresses and snippets you keep retyping or showing at the door, encrypted on your device and one tap or one shortcut away.',
        category: 'Productivity',
        url: '/shelf/',
        appStoreUrl: 'https://apps.apple.com/app/id6762406443',
        price: '1.99',
        imageUrl: 'img/apple/shelf/Shelf-Mac-Main.webp',
        cardImageUrl: 'img/apple/shelf/Shelf-HomeCard.webp',
        description: 'Door codes, IBANs and the command you paste every Monday usually sit scattered across old chats, notes and emails. Shelf keeps them in one place you can search in a second.',
        tags: ['Snippets', 'Cards', 'QR', 'Clipboard'],
        platforms: ['macOS', 'iPadOS', 'iOS', 'watchOS'],
        layout: 'card',
        features: [
            'A tap on iPhone and iPad, a global shortcut on the Mac or a Home Screen widget, and a reader on Apple Watch',
            'Vouchers, passes and tickets as QR codes or barcodes, ready to scan at the till or the gate',
            'The stuff near you comes first, and an arrival reminder shows the door code when you get there',
            'Paste anything and Shelf recognises it, so you can call the number, write the email or open the address in your map app',
            'Hidden values stay masked until you peek and clear from the clipboard 60 seconds after a copy',
            'Encrypted with AES-256-GCM on your device before it syncs through your own iCloud',
        ],
    },
    {
        title: 'Strum',
        iconUrl: 'img/apple/strum/Strum_light.webp',
        label: 'Tabs made easy',
        pitch: 'Write ukulele and guitar tabs, hear them on a recorded instrument and learn them with a metronome that scrolls the tab for you.',
        category: 'Music',
        url: '/strum/',
        appStoreUrl: 'https://apps.apple.com/app/id6764788253',
        price: '3.99',
        imageUrl: 'img/apple/strum/Strum-Pad-Library.webp',
        cardImageUrl: 'img/apple/strum/Strum-HomeCard.webp',
        description: 'Learning a song is easier when you can see the tab, hear it and play along at your own pace. Strum puts all three in one app.',
        tags: ['Ukulele', 'Guitar', 'Tabs'],
        platforms: ['macOS', 'iPadOS', 'iOS'],
        layout: 'card',
        features: [
            'Tap any beat to set the frets, pick chords from a grid and build your own strum patterns',
            'Write the details that make a tab sound right: hammer-ons, slides, grace notes, accents, swing and 1st and 2nd endings',
            'Hear the song on a recorded instrument, and set a capo while the tab keeps the frets you hold',
            'A metronome that scrolls the tab as you play and ramps up the tempo, and a Practice Hub that loops the passage you are learning',
            'A built-in tuner, custom tunings and songs synced through your own iCloud, on iPhone, iPad, Mac and iPhone Duo',
        ],
    },
    {
        title: 'Soar',
        iconUrl: 'img/apple/soar/Soar_light.webp',
        label: 'Easy bodyweight workouts',
        pitch: 'Bodyweight workouts on iPhone and Apple Watch, planned for you set by set, so all you have to do is start.',
        category: 'Health & Fitness',
        url: '/soar/',
        appStoreUrl: 'https://apps.apple.com/app/id6766879237',
        price: '1.99',
        imageUrl: 'img/apple/soar/Soar-Card.webp',
        cardImageUrl: 'img/apple/soar/Soar-HomeCard.webp',
        description: 'Training is easier to keep up when you never have to plan it. Soar plans every workout for you: pick your exercises and do the sets it shows. Every two weeks a workout becomes a one-set test, and your result plans the next two weeks.',
        tags: ['Bodyweight', 'Workouts', 'Fitness'],
        platforms: ['iOS', 'watchOS'],
        layout: 'card',
        features: [
            'Push-ups, pull-ups, dips, squats, lunges and plank, three days a week or in shorter sessions six days a week',
            'Each workout asks a little more than the last, with an easier version to start on if you cannot do a push-up, pull-up or dip yet',
            'Nine levels for every exercise from Starter to Hero, a chart of every test and a calendar with your streak',
            'Today\'s workout on your Apple Watch, saved to Apple Health if you want it and synced through your own iCloud',
        ],
    },
];
