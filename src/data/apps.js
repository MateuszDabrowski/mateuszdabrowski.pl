/**
 * Apps shown on the homepage and on the Apps page (src/pages/apps.mdx).
 *
 * One list for both, so a new app or a changed description lands in both places.
 * Titles are plain strings: they double as image alt text, and a JSX fragment
 * there rendered as "[object Object]".
 *
 * tags open with the app's field, then what it works with (the author,
 * 22 December 2026: "first tag should be category"): Music, Fitness or
 * Productivity for the store apps, Salesforce for the two free tools.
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
 * pitch also opens the app's rows on What's new and in the feeds, and is the
 * app's description in the structured data, so it says what the app's own
 * page leads with (its title and meta description).
 *
 * schemaCategory is the app's category in the words schema.org lists for
 * applications, for the structured data only. The store apps take the one
 * Apple's own App Store page gives them.
 *
 * url is the app's page on this site. appUrl is for a web tool that runs
 * somewhere else (Diagramforce, on its own domain): its button opens the tool,
 * while its name, its image and "Learn more" open the page.
 * ctaUrl is for a tool whose button leads to a place on its own page: SQL
 * Studio's Get App opens its deployment guide, as there is nothing to open
 * before it is installed. githubUrl shows as the GitHub mark beside the button.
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
 * same mirrored, Sonor three iPhones. imageUrl stays the image of the
 * app's own row elsewhere.
 *
 * Slot's pictures come from the Slot project's Showcase capture since
 * 4 December 2026. imageUrl is its page's first picture. The card
 * (slot/page/home-card.webp) is the two-window picture of its accounts row, an
 * amber Outlook window over a blue Gmail one, on the site blue with the cards'
 * navy shadow: at card size two windows in two colours read at once, and one
 * dark window did not. Make it again when that picture changes (the picture
 * 1362px wide, centred on 1600x1000).
 * Diagramforce's row keeps its architecture diagram of April 2026. Its page's
 * first picture, a Flow, was tried here the same day and looked sparse at row
 * size, where most of it is empty canvas.
 */
export const apps = [
    {
        title: 'Diagramforce',
        iconUrl: 'img/apps/diagramforce-icon.webp',
        label: 'Diagramming for Trailblazers',
        pitch: 'A free, open-source diagram editor for Salesforce that imports your org\'s Flows, objects and Data 360 mappings as editable diagrams.',
        category: 'Productivity',
        schemaCategory: 'DesignApplication',
        url: '/diagramforce/',
        appUrl: 'https://diagramforce.com',
        githubUrl: 'https://github.com/MateuszDabrowski/diagramforce',
        imageUrl: 'img/article/index-image-tool-diagramforce.webp',
        description: 'A Salesforce diagram drawn by hand is out of date with the next release. Diagramforce draws your Flows, objects and Data 360 mappings from your org\'s metadata (in your browser, with no account), and its Claude plugin fetches that metadata for you.',
        tags: ['Salesforce', 'Diagrams', 'Data 360', 'Claude Plugin'],
        platforms: ['Web'],
        cta: 'Open App',
        badge: 'FREE',
        layout: 'row',
        features: [
            'Architecture diagrams, data models, Data 360 mappings with field-level lineage, Salesforce Flows, processes, sequence diagrams, org charts and Gantt charts',
            'Imports Flows, objects, Agentforce agents, SQL queries, Data 360 mappings, data model objects, batch data transforms and calculated insights, data graphs, context definitions and the role hierarchy, by file or by paste',
            'A Claude plugin that reads your org through the Salesforce CLI and validates each diagram so it opens intact',
            '1,700+ SLDS icons for clouds, products and integrations',
            'Diagrams stay in your browser or your own Google Drive, and you share them as a link or an embed',
        ],
    },
    {
        title: 'SQL Studio',
        iconUrl: 'img/apps/diagramforce-icon.webp',
        label: 'MCE SQL editor in your own account',
        pitch: 'A free, open-source alternative to Query Studio for Marketing Cloud Engagement, running inside your own account with your MCE login.',
        category: 'Productivity',
        schemaCategory: 'DeveloperApplication',
        url: '/sql-studio/',
        ctaUrl: '/sql-studio/#deployment-guide',
        githubUrl: 'https://github.com/MateuszDabrowski/sqlstudio',
        imageUrl: 'img/apps/sql-studio/hero.webp',
        description: 'Everything you used Query Studio for: run a query into a temporary Data Extension, check the results below your SQL and save it as a Query Activity. And then some: four queries at once, a Venn for every JOIN, a timeline for every date condition and results saved to a new Data Extension.',
        tags: ['Salesforce', 'SQL', 'Open Source'],
        platforms: ['MCE'],
        cta: 'Get App',
        badge: 'FREE',
        layout: 'row',
        features: [
            'Four query tabs that run at the same time, each on its own Query Activity',
            'Autocomplete, one-click joins and a search sidebar for every Data View and Data Extension in your Business Unit, and snippets shared with your team',
            'Lint rules for what MCE refuses (an unpaired apostrophe in a comment, a query that opens with a common table expression), most with a one-click fix, and MCE\'s own error messages with an explanation',
            'Paged, sortable results with no row limit, a CSV export of every row, and Save to DE to keep them in a new Data Extension',
        ],
    },
    {
        title: 'Slot',
        iconUrl: 'img/apple/slot/Slot_light.webp',
        label: 'Your inboxes in one app',
        pitch: 'A Gmail and Outlook desktop app for Mac, for one or more Google and Microsoft accounts.',
        category: 'Productivity',
        schemaCategory: 'BusinessApplication',
        url: '/slot/',
        appStoreUrl: 'https://apps.apple.com/app/id6796483262',
        price: '2.99',
        imageUrl: 'img/apple/slot/page/hero.webp',
        cardImageUrl: 'img/apple/slot/page/home-card.webp',
        description: 'If you work across several Google and Microsoft accounts, Slot gives you one agenda for the day across all of them, notes that follow you from account to account and links that open in the right account.',
        tags: ['Productivity', 'Gmail', 'Outlook', 'Calendar'],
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
        schemaCategory: 'UtilitiesApplication',
        url: '/shelf/',
        appStoreUrl: 'https://apps.apple.com/app/id6762406443',
        price: '1.99',
        imageUrl: 'img/apple/shelf/Shelf-Mac-Main.webp',
        cardImageUrl: 'img/apple/shelf/Shelf-HomeCard.webp',
        description: 'Door codes, IBANs and the command you paste every Monday usually sit scattered across old chats, notes and emails. Shelf keeps them together, and its search finds them as you type.',
        tags: ['Productivity', 'Snippets', 'Clipboard', 'QR Codes'],
        platforms: ['macOS', 'iPadOS', 'iOS', 'watchOS'],
        layout: 'card',
        features: [
            'A tap on iPhone and iPad, a global shortcut on the Mac or a Home Screen widget, and a reader on Apple Watch',
            'Vouchers, passes and tickets as QR codes or barcodes, ready to scan at the till or the gate',
            'The stuff near you comes first, and an arrival reminder shows the door code when you get there',
            'Shelf knows what you paste (a link, an email, an address), and one tap opens the page, starts the email or shows the place in your map app',
            'Hidden values stay masked until you peek, and clear themselves from the clipboard 60 seconds after a copy',
            'Encrypted with AES-256-GCM on your device before it syncs through your own iCloud',
        ],
    },
    {
        title: 'Strum',
        iconUrl: 'img/apple/strum/Strum_light.webp',
        label: 'Tabs made easy',
        pitch: 'Write ukulele and guitar tabs, hear them on a recorded instrument and learn them with a metronome that scrolls the tab.',
        category: 'Music',
        schemaCategory: 'MultimediaApplication',
        url: '/strum/',
        appStoreUrl: 'https://apps.apple.com/app/id6764788253',
        price: '3.99',
        imageUrl: 'img/apple/strum/Strum-Pad-Library.webp',
        cardImageUrl: 'img/apple/strum/Strum-HomeCard.webp',
        description: 'Strum shows staff, tab, chords and lyrics on one screen, plays the song back to check your timing, and ramps the tempo as you practise.',
        tags: ['Music', 'Ukulele', 'Guitar', 'Tabs'],
        platforms: ['macOS', 'iPadOS', 'iOS'],
        layout: 'card',
        features: [
            'Tap any beat to set the frets, pick chords from a grid and build your own strum patterns',
            'Write the details that make a tab sound right, like hammer-ons, slides, grace notes, accents, swing and 1st and 2nd endings',
            'Set a capo, and the tab keeps the frets you hold',
            'Open your Guitar Pro 7 and 8 files as Strum songs',
            'A metronome that scrolls the tab as you play, and Train, which repeats the passage you are learning a little faster each time',
            'A built-in tuner, custom tunings and songs synced through iCloud, on iPhone, iPad, Mac and iPhone Duo',
        ],
    },
    {
        title: 'Soar',
        iconUrl: 'img/apple/soar/Soar_light.webp',
        label: 'Easy bodyweight workouts',
        pitch: 'Bodyweight workouts on iPhone and Apple Watch, planned for you set by set.',
        category: 'Health & Fitness',
        schemaCategory: 'HealthApplication',
        url: '/soar/',
        appStoreUrl: 'https://apps.apple.com/app/id6766879237',
        price: '1.99',
        imageUrl: 'img/apple/soar/Soar-Card.webp',
        cardImageUrl: 'img/apple/soar/Soar-HomeCard.webp',
        description: 'Soar is made for everyone who keeps meaning to start training and never does. Pick your exercises, and it plans every workout - you do the sets it shows. Every two weeks a workout becomes a one-set test, and Soar plans the next two weeks from your result.',
        tags: ['Fitness', 'Bodyweight', 'Workout Plan'],
        platforms: ['iOS', 'watchOS'],
        layout: 'card',
        features: [
            'Push-ups, pull-ups, dips, squats, lunges and plank, three days a week or in shorter sessions six days a week',
            'Each workout asks a little more than the last, with an easier version to start on if you cannot do a push-up, pull-up or dip yet',
            'Nine levels for every exercise from Starter to Hero, a chart of every test and a calendar with your streak',
            'Today\'s workout on your Apple Watch, saved to Apple Health if you want it and synced through iCloud',
        ],
    },
    // Sonor is not on the App Store yet (drafted 21 December 2026): no appStoreUrl, so both pages
    // show Coming soon. It is paid once, up front, at a confirmed USD 3.99: add price: '3.99'
    // here with appStoreUrl on launch day. The card is three light iPhone screens
    // from the Sonor session's captures (the Practise tab with a held note, Progress and a dwójnica
    // song in Read), made by the script named on the Sonor page.
    {
        title: 'Sonor',
        iconUrl: 'img/apple/sonor/Sonor_light.webp',
        label: 'Recorder breath trainer',
        pitch: 'A breath trainer for the recorder, whistle and double flute that shows how steady you hold each note.',
        category: 'Music',
        schemaCategory: 'MultimediaApplication',
        url: '/sonor/',
        appStoreUrl: 'https://apps.apple.com/app/id6843164456',
        price: '3.99',
        imageUrl: 'img/apple/sonor/page/hero.webp',
        cardImageUrl: 'img/apple/sonor/Sonor-HomeCard.webp',
        description: 'Hold a note, and Sonor draws its pitch as you play and measures how much it wobbled. It keeps your progress apart for every instrument and every player, suggests what to practise next, and has 18 starter songs for recorders, the whistle and the double flute.',
        tags: ['Music', 'Recorder', 'Breath Training'],
        platforms: ['iOS'],
        layout: 'card',
        features: [
            'Works out which note you play, and draws its pitch live while you hold it',
            'Steadiness, drift and wobble for every held note, and time to pitch for every attack',
            'Progress for every note, and the notes to practise next',
            'Separate progress for every instrument and every player, on one iPhone',
            'Eight fingering charts for recorders, whistles and double flutes, and 18 starter songs',
        ],
    },
];
