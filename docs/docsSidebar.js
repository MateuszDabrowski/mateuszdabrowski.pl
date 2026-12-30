module.exports = {
    docs: [
        {
            type: 'category',
            label: 'Salesforce',
            link: {
                type: 'generated-index',
                title: 'Salesforce',
                description: 'Docs, code snippets and configuration guides for Salesforce Marketing Cloud Next, Engagement, Personalization and Data 360. If you are not sure which Marketing Cloud you use, start with SFMC Product Names Explained.',
                keywords: ['Salesforce'],
                image: 'img/og/og-image-sf.png',
            },
            items: [
                {
                    type: 'link',
                    label: 'SFMC Product Names Explained',
                    className: 'sidebar-crosslink',
                    href: '/sites/faq/salesforce/what-is-the-difference-between-sf-marketing-clouds/',
                },
                {
                    type: 'category',
                    label: 'Marketing Cloud Next',
                    link: {
                        type: 'generated-index',
                        title: 'Salesforce Marketing Cloud Next',
                        description: 'Learn about code and configuration best practices in Salesforce Marketing Cloud Next (Growth & Advanced). From segmentation through personalization and configuration options that everyone should know.',
                        slug: 'category/salesforce/marketing-cloud',
                        keywords: ['Salesforce', 'Marketing Cloud Next', 'Agentforce Marketing'],
                        image: 'img/og/og-image-sf-mcn.png',
                    },
                    items: [
                        {
                            type: 'category',
                            label: 'Config',
                            link: {
                                type: 'generated-index',
                                title: 'Salesforce Marketing Cloud Next Config',
                                description: 'Most of the things in Salesforce Marketing Cloud Next aren\'t coding. Business Units. Data Kits. Segmentation. Here I focus on the most important ones that are crucial for Marketing Cloud users.',
                                slug: 'category/salesforce/marketing-cloud/config',
                                keywords: ['Salesforce', 'Marketing Cloud', 'Agentforce Marketing', 'Configuration'],
                                image: 'img/og/og-image-sf-mcn-config.png',
                            },
                            items: [
                                'salesforce/marketing-cloud/config/ip-warming-deliverability',
                                'salesforce/marketing-cloud/config/business-units',
                                // The article lives under Data 360. Linked here because MC Next keeps almost no
                                // data of its own and bills Data 360 for it, which the article's last section covers.
                                {
                                    type: 'link',
                                    label: 'Data 360 Licensing',
                                    className: 'sidebar-crosslink',
                                    href: '/docs/salesforce/data-360/config/licensing/#data-360-licensing-for-marketing-cloud-next',
                                },
                                // The article lives under Data 360, as Digital Wallet alerts cover every card.
                                // Linked here because MC Next sends draw on the Message Credits cards it watches.
                                // Both cross-links point at a section. A link to the page itself is active
                                // whenever the article is open, which also opens this section in the sidebar.
                                {
                                    type: 'link',
                                    label: 'Credit Consumption Alerts',
                                    className: 'sidebar-crosslink',
                                    href: '/docs/salesforce/data-360/config/credit-consumption-alerts/#data-360-credit-consumption',
                                },
                            ],
                        },
                        {
                            type: 'doc',
                            id: 'salesforce/marketing-cloud/ideas',
                            label: 'Ideas',
                        },
                    ],
                },
                {
                    type: 'category',
                    label: 'Marketing Cloud Engagement',
                    link: {
                        type: 'generated-index',
                        title: 'Salesforce Marketing Cloud Engagement',
                        description: 'Learn about code and configuration best practices in Salesforce Marketing Cloud Engagement (formerly ExactTarget). From SQL and SSJS to AMPScript and configuration options that everyone should know.',
                        slug: 'category/salesforce/marketing-cloud-engagement',
                        keywords: ['Salesforce', 'Marketing Cloud Engagement'],
                        image: 'img/og/og-image-sf-mce.png',
                    },
                    items: [
                        {
                            type: 'doc',
                            id: 'salesforce/marketing-cloud-engagement/zen-of-marketing-cloud',
                        },
                        {
                            type: 'category',
                            label: 'SQL',
                            link: {
                                type: 'generated-index',
                                title: 'Salesforce Marketing Cloud Engagement SQL',
                                description: 'To fully leverage the Salesforce Marketing Cloud Engagement Data Extensions and Automation Studio, SQL is a must-have. Here I gathered both the language basics and some of the most valuable snippets to copy and paste shamelessly.',
                                slug: 'category/salesforce/marketing-cloud-engagement/sql',
                                keywords: ['Salesforce', 'Marketing Cloud Engagement', 'SQL'],
                                image: 'img/og/og-image-sf-mce-sql.png',
                            },
                            items: [
                                'salesforce/marketing-cloud-engagement/sql/sql-basics',
                                'salesforce/marketing-cloud-engagement/sql/sql-select',
                                'salesforce/marketing-cloud-engagement/sql/sql-from',
                                'salesforce/marketing-cloud-engagement/sql/sql-join',
                                'salesforce/marketing-cloud-engagement/sql/sql-where',
                                'salesforce/marketing-cloud-engagement/sql/sql-case',
                                'salesforce/marketing-cloud-engagement/sql/sql-like',
                                'salesforce/marketing-cloud-engagement/sql/sql-string-functions',
                                'salesforce/marketing-cloud-engagement/sql/sql-date-functions',
                                'salesforce/marketing-cloud-engagement/sql/sql-numeric-functions',
                                'salesforce/marketing-cloud-engagement/sql/sql-conversion-functions',
                                'salesforce/marketing-cloud-engagement/sql/sql-aggregate-functions',
                                'salesforce/marketing-cloud-engagement/sql/sql-window-functions',
                                'salesforce/marketing-cloud-engagement/sql/sql-null-functions',
                                'salesforce/marketing-cloud-engagement/sql/sql-json-functions',
                                'salesforce/marketing-cloud-engagement/sql/sql-style-guide',
                                'salesforce/marketing-cloud-engagement/sql/sql-errors',
                                {
                                    type: 'category',
                                    label: 'Snippets',
                                    link: {
                                        type: 'generated-index',
                                        title: 'Salesforce Marketing Cloud Engagement SQL Snippets',
                                        description: 'Ready-to-use Salesforce Marketing Cloud Engagement SQL Snippets.',
                                        slug: 'category/salesforce/marketing-cloud-engagement/sql/snippets',
                                        keywords: ['Salesforce', 'Marketing Cloud Engagement', 'SQL'],
                                        image: 'img/og/og-image-sf-mce-sql-snippets.png',
                                    },
                                    items: [
                                        'salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-email-sends',
                                        'salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-value-length',
                                        'salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-all-contacts',
                                    ],
                                },
                                {
                                    type: 'link',
                                    label: 'SQL Studio',
                                    className: 'sidebar-crosslink',
                                    href: '/sql-studio/',
                                },
                            ],
                        },
                        {
                            type: 'category',
                            label: 'SSJS',
                            link: {
                                type: 'generated-index',
                                title: 'Salesforce Marketing Cloud Engagement SSJS',
                                description: 'SSJS is an XX-century version of JavaScript paired with proprietary libraries created by Salesforce. It is one of the programmatic tools useful to leverage Marketing Cloud to its fullest potential. I am creating this documentation to make my (and hopefully also yours) work easier.',
                                slug: 'category/salesforce/marketing-cloud-engagement/ssjs',
                                keywords: ['Salesforce', 'Marketing Cloud Engagement', 'SSJS'],
                                image: 'img/og/og-image-sf-mce-ssjs.png',
                            },
                            items: [
                                'salesforce/marketing-cloud-engagement/ssjs/ssjs-if-and-switch',
                                'salesforce/marketing-cloud-engagement/ssjs/ssjs-loops',
                                'salesforce/marketing-cloud-engagement/ssjs/debugging-ssjs',
                                'salesforce/marketing-cloud-engagement/ssjs/ssjs-style-guide',
                                'salesforce/marketing-cloud-engagement/ssjs/ssjs-vs-ampscript-performance',
                                {
                                    type: 'category',
                                    label: 'Snippets',
                                    link: {
                                        type: 'generated-index',
                                        title: 'Salesforce Marketing Cloud Engagement SSJS Snippets',
                                        description: 'Ready-to-use Salesforce Marketing Cloud Engagement SSJS Snippets.',
                                        slug: 'category/salesforce/marketing-cloud-engagement/ssjs/snippets',
                                        keywords: ['Salesforce', 'Marketing Cloud Engagement', 'SSJS'],
                                        image: 'img/og/og-image-sf-mce-ssjs-snippets.png',
                                    },
                                    items: [
                                        'salesforce/marketing-cloud-engagement/ssjs/snippets/ssjs-script-template',
                                        'salesforce/marketing-cloud-engagement/ssjs/snippets/sfmc-cloud-page-apps',
                                        'salesforce/marketing-cloud-engagement/ssjs/snippets/ssjs-mobileconnect-phone-change',
                                        'salesforce/marketing-cloud-engagement/ssjs/snippets/ampscript-in-ssjs',
                                    ],
                                },
                                {
                                    type: 'link',
                                    label: 'Official SSJS Docs',
                                    href: 'https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_serverSideJavaScript.html',
                                },
                            ],
                        },
                        {
                            type: 'category',
                            label: 'AMPScript',
                            link: {
                                type: 'generated-index',
                                title: 'Salesforce Marketing Cloud Engagement AMPScript',
                                description: 'AMPScript is a proprietary scripting language in Salesforce Marketing Cloud Engagement along with SSJS. Out of the two, it is simpler and more performant, but too limited for complex solutions. Good starting point for marketers without development experience. Best option for scripting in messaging.',
                                slug: 'category/salesforce/marketing-cloud-engagement/ampscript',
                                keywords: ['Salesforce', 'Marketing Cloud Engagement', 'AMPScript'],
                                image: 'img/og/og-image-sf-mce-ampscript.png',
                            },
                            items: [
                                'salesforce/marketing-cloud-engagement/ampscript/ampscript-style-guide',
                                'salesforce/marketing-cloud-engagement/ssjs/ssjs-vs-ampscript-performance',
                                {
                                    type: 'category',
                                    label: 'Snippets',
                                    link: {
                                        type: 'generated-index',
                                        title: 'Salesforce Marketing Cloud Engagement AMPScript Snippets',
                                        description: 'Ready-to-use Salesforce Marketing Cloud Engagement AMPScript Snippets.',
                                        slug: 'category/salesforce/marketing-cloud-engagement/ampscript/snippets',
                                        keywords: ['Salesforce', 'Marketing Cloud Engagement', 'AMPScript'],
                                        image: 'img/og/og-image-sf-mce-ampscript-snippets.png',
                                    },
                                    items: [
                                        'salesforce/marketing-cloud-engagement/ssjs/snippets/ampscript-in-ssjs',
                                    ],
                                },
                                {
                                    type: 'link',
                                    label: 'Official AMPScript Docs',
                                    href: 'https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ampscript.html',
                                },
                            ],
                        },
                        {
                            type: 'category',
                            label: 'Config',
                            link: {
                                type: 'generated-index',
                                title: 'Salesforce Marketing Cloud Engagement Config',
                                description: 'Many things in Salesforce Marketing Cloud Engagement aren\'t coding but have a massive impact on the code. Permissions. System Data Views. Configuration options. Here I focus on the most important ones that are crucial for Marketing Cloud developers.',
                                slug: 'category/salesforce/marketing-cloud-engagement/config',
                                keywords: ['Salesforce', 'Marketing Cloud Engagement', 'Configuration'],
                                image: 'img/og/og-image-sf-mce-config.png',
                            },
                            items: [
                                'salesforce/marketing-cloud-engagement/config/licence-limits',
                                'salesforce/marketing-cloud-engagement/config/system-data-views',
                                'salesforce/marketing-cloud-engagement/config/mobile-connect-data-views',
                                'salesforce/marketing-cloud-engagement/config/mobile-push-data-views',
                                'salesforce/marketing-cloud-engagement/config/mcc-integration-patterns',
                                'salesforce/marketing-cloud-engagement/config/contact-deletion',
                                'salesforce/marketing-cloud-engagement/config/enhanced-send-log',
                                'salesforce/marketing-cloud-engagement/config/behavioral-triggers',
                                'salesforce/marketing-cloud-engagement/config/code-resource',
                                'salesforce/marketing-cloud-engagement/config/appexchange-solutions',
                                'salesforce/marketing-cloud-engagement/config/features-on-demand',
                                'salesforce/marketing-cloud-engagement/config/export-import-document-sfmc-roles',
                            ],
                        },
                        {
                            type: 'category',
                            label: 'Webinars',
                            link: {
                                type: 'generated-index',
                                title: 'Salesforce Marketing Cloud Engagement Webinars',
                                description: 'My sessions on various aspects of Salesforce Marketing Cloud Engagement with summary, recordings, slides, snippets and articles. All-in-one, all for free.',
                                slug: 'category/salesforce/marketing-cloud-engagement/webinars',
                                keywords: ['Salesforce', 'Marketing Cloud Engagement', 'Webinar'],
                                image: 'img/og/og-image-sf-mce-webinars.png',
                            },
                            items: [
                                'salesforce/marketing-cloud-engagement/config/webinars/mce-account-architecture',
                                'salesforce/marketing-cloud-engagement/config/webinars/mce-salesforce-data-in-journey-builder',
                                'salesforce/marketing-cloud-engagement/config/webinars/mce-architecting-web-solutions',
                                'salesforce/marketing-cloud-engagement/config/webinars/mce-cloud-page-apps',
                            ],
                        },
                        {
                            type: 'doc',
                            id: 'salesforce/marketing-cloud-engagement/ideas',
                            label: 'Ideas',
                        },
                    ],
                },
                {
                    type: 'category',
                    label: 'Marketing Cloud Personalization',
                    link: {
                        type: 'generated-index',
                        title: 'Salesforce Marketing Cloud Personalization',
                        description: 'Salesforce Marketing Cloud Personalization (Interaction Studio) is a cross-channel real-time hyper-personalisation engine in Salesforce Marketing Cloud Engagement. Behind that cool-looking description is a powerful tool that lets your company adapt every point of contact to each person. Neat!',
                        slug: 'category/salesforce/marketing-cloud-personalization',
                        keywords: ['Salesforce', 'Marketing Cloud Personalization', 'Interaction Studio', 'Personalisation'],
                        image: 'img/og/og-image-sf-mcp.png',
                    },
                    items: [
                        'salesforce/marketing-cloud-personalization/catalog-architecture',
                        'salesforce/marketing-cloud-personalization/open-time-email',
                        {
                            type: 'category',
                            label: 'Serverside Code',
                            link: {
                                type: 'generated-index',
                                title: 'Salesforce Marketing Cloud Personalization Serverside Code',
                                description: 'Guides focused on various aspects of Salesforce Marketing Cloud Personalization (Interaction Studio) Serverside Code.',
                                slug: 'category/salesforce/marketing-cloud-personalization/serverside-code',
                                keywords: ['Salesforce', 'Marketing Cloud Personalization', 'Interaction Studio', 'Personalisation', 'TypeScript'],
                                image: 'img/og/og-image-sf-mcp-serverside-code.png',
                            },
                            items: [
                                'salesforce/marketing-cloud-personalization/serverside-code-basics',
                                'salesforce/marketing-cloud-personalization/serverside-code-properties',
                                'salesforce/marketing-cloud-personalization/serverside-code-context',
                            ],
                        },
                        {
                            type: 'category',
                            label: 'Snippets',
                            link: {
                                type: 'generated-index',
                                title: 'Salesforce Marketing Cloud Personalization Snippets',
                                description: 'Ready-to-use Salesforce Marketing Cloud Personalization (Interaction Studio) Snippets.',
                                slug: 'category/salesforce/marketing-cloud-personalization/snippets',
                                keywords: ['Salesforce', 'Marketing Cloud Personalization', 'Interaction Studio', 'Personalisation'],
                                image: 'img/og/og-image-sf-mcp-snippets.png',
                            },
                            items: [
                                'salesforce/marketing-cloud-personalization/snippets/catalog-etl-metadata-viewer',
                            ],
                        },
                        {
                            type: 'doc',
                            id: 'salesforce/marketing-cloud-personalization/ideas',
                            label: 'Ideas',
                        },
                        {
                            type: 'link',
                            label: 'MCP Templates Repository',
                            href: 'https://github.com/MateuszDabrowski/mcp-campaign-templates',
                        },
                        {
                            type: 'link',
                            label: 'Official MCP Business Docs',
                            href: 'https://help.salesforce.com/s/articleView?id=sf.mc_pers.htm',
                        },
                        {
                            type: 'link',
                            label: 'Official MCP Developer Docs',
                            href: 'https://developer.salesforce.com/docs/marketing/personalization/guide/get-started.html',
                        },
                    ],
                },
                {
                    type: 'category',
                    label: 'Data 360',
                    link: {
                        type: 'generated-index',
                        title: 'Salesforce Data 360',
                        description: 'Learn about configuration best practices in Salesforce Data 360 (formerly Data Cloud). From data streams through identity resolution to segmentation and configuration options that everyone should know.',
                        slug: 'category/salesforce/data-360',
                        keywords: ['Salesforce', 'Data 360', 'Data Cloud'],
                        image: 'img/og/og-image-sf-d360.png',
                    },
                    items: [
                        {
                            type: 'category',
                            label: 'Config',
                            link: {
                                type: 'generated-index',
                                title: 'Salesforce Data 360 Config',
                                description: 'Most of the things in Salesforce Data 360 aren\'t coding. Data Streams. Identity Resolution. Credit Consumption. Here I focus on the most important ones that are crucial for Data 360 users.',
                                slug: 'category/salesforce/data-360/config',
                                keywords: ['Salesforce', 'Data 360', 'Data Cloud', 'Configuration'],
                                image: 'img/og/og-image-sf-d360-config.png',
                            },
                            items: [
                                'salesforce/data-360/config/licensing',
                                'salesforce/data-360/config/credit-consumption',
                                'salesforce/data-360/config/credit-consumption-alerts',
                            ],
                        },
                    ],
                },
            // Cross-cloud indexes (inside Salesforce) for the two formats the navbar links to. Items are
            // refs, so each page keeps its cloud folder as home (breadcrumbs, prev/next).
            // The refs feed the index page's cards; in the sidebar the folder is shown
            // as a plain row (children hidden via .sidebar-index), so no page is listed twice.
            {
                type: 'category',
                label: 'Webinars',
                className: 'sidebar-index',
                link: {
                    type: 'generated-index',
                    title: 'Webinars',
                    description: 'My sessions on various aspects of Salesforce Marketing Cloud with summary, recordings, slides, snippets and articles.',
                    slug: 'category/webinars',
                    keywords: ['Salesforce', 'Marketing Cloud Engagement', 'Webinar'],
                    image: 'img/og/og-image-sf-mce-webinars.png',
                },
                items: [
                    { type: 'ref', id: 'salesforce/marketing-cloud-engagement/config/webinars/mce-account-architecture' },
                    { type: 'ref', id: 'salesforce/marketing-cloud-engagement/config/webinars/mce-salesforce-data-in-journey-builder' },
                    { type: 'ref', id: 'salesforce/marketing-cloud-engagement/config/webinars/mce-architecting-web-solutions' },
                    { type: 'ref', id: 'salesforce/marketing-cloud-engagement/config/webinars/mce-cloud-page-apps' },
                ],
            },
            {
                type: 'category',
                label: 'Ideas',
                className: 'sidebar-index',
                link: {
                    type: 'generated-index',
                    title: 'Ideas',
                    description: 'Here you can find all my Salesforce IdeaExchange contributions by solution. Let\'s make the change!',
                    slug: 'category/ideas',
                    keywords: ['Salesforce', 'IdeaExchange'],
                    image: 'img/og/og-image-sf-ideas.png',
                },
                items: [
                    { type: 'ref', id: 'salesforce/marketing-cloud/ideas', label: 'Marketing Cloud Next' },
                    { type: 'ref', id: 'salesforce/marketing-cloud-engagement/ideas', label: 'Marketing Cloud Engagement' },
                    { type: 'ref', id: 'salesforce/marketing-cloud-personalization/ideas', label: 'Marketing Cloud Personalization' },
                ],
            },
            ],
        },
        {
            type: 'category',
            label: 'JavaScript',
            link: {
                type: 'generated-index',
                title: 'JavaScript',
                description: 'In this part, I am gathering selected elements of modern vanilla JavaScript that I find helpful for marketing technologists. Expect guides on asynchronous calls to API and backend resources, form-focused DOM manipulation and playing with data objects.',
                keywords: ['JavaScript', 'JS'],
                image: 'img/og/og-image-js.png',
            },
            items: [
                'js/js-if-and-switch',
                'js/js-loops',
                'js/js-dom',
                {
                    type: 'category',
                    label: 'Snippets',
                    link: {
                        type: 'generated-index',
                        title: 'JS Snippets',
                        description: 'Ready-to-use JavaScript Snippets.',
                        slug: 'category/javascript/snippets',
                        keywords: ['JavaScript', 'JS'],
                        image: 'img/og/og-image-js-snippets.png',
                    },
                    items: [
                        'js/snippets/tailor-with-data',
                        'js/snippets/engage-with-countdown',
                    ],
                },
            ],
        },
    ],
};
