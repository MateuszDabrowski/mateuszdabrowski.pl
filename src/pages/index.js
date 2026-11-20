/* eslint-disable import/no-unresolved */
/* eslint-disable react/jsx-props-no-spreading */
import React, { useState, useEffect } from 'react';
import clsx from 'clsx';

import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { PageMetadata } from '@docusaurus/theme-common';
import { popularDocs as highlightedArticles } from '@site/src/data/popularDocs';
import { apps } from '@site/src/data/apps';
import { AppRow, AppCarousel } from '@site/src/components/AppShowcase';

import styles from './styles.module.css';

const dynamicHeroWords = ['code', 'agent', 'flow'];
// The word box is as wide as the longest word, so the line keeps its length.
// A box that followed each word let the line rewrap between 798 and 822 px and
// between 522 and 538 px, moving the whole page every five seconds (CLS).
const heroWordWidth = Math.max(...dynamicHeroWords.map((word) => word.length));

/**
 * Hero Component with dynamic word-switching and scrolling animation.
 *
 * @return {JSX.Element} The updated Hero component.
 */
function Hero() {
    const [currentToolIndex, setCurrentToolIndex] = useState(0);

    useEffect(() => {
        // Under the OS reduce-motion setting the word stays put instead of cycling.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return undefined;
        }
        const interval = setInterval(() => {
            setCurrentToolIndex((prevIndex) => (prevIndex + 1) % dynamicHeroWords.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className={styles.hero}>
            <div className={styles.heroInner}>
                <h1 className={styles.heroProjectTagline}>
                    Automate{' '}
                    <span className={styles.heroProjectKeywords}>
                        Marketing Automation
                    </span>

                </h1>
                <h2 className={styles.heroProjectSubTagline}>
                    <span className={styles.heroCodeFunction}>let</span>{' '}
                    {/* Decorative: not a live region, or screen readers would
                        announce the new word every five seconds for as long as
                        the page is open. */}
                    {/* The box keeps the longest word's width. The key remounts
                        the word so its fade-in runs on every swap. */}
                    <span
                        className={styles.heroCodeVariable}
                        style={{ width: `${heroWordWidth}ch` }}
                        aria-hidden="true"
                    >
                        <span key={dynamicHeroWords[currentToolIndex]} className={styles.heroWordSwap}>
                            {dynamicHeroWords[currentToolIndex]}
                        </span>
                    </span>{' '}
                    <span className={styles.heroCodeSymbols}>=</span>{' '}
                    <span className={styles.heroCodeFunction}>do</span>
                    <span className={styles.heroCodeSymbols}>(</span>
                    <span className={styles.heroCodeValue}>'our job'</span>
                    <span className={styles.heroCodeSymbols}>);</span>
                </h2>
            </div>
        </div>
    );
}

const about = {
    imageUrl: 'img/md_profile_icon.webp',
    title: <>About me</>,
    description: (
        <>
            Ahoj! I'm Mateusz Dąbrowski - European Salesforce MVP & Architect working on Marketing Automation and AI Agents. I constantly learn about MarTech, process automation, data architecture, agents and custom code and share about it here as docs, snippets and apps.
        </>
    ),
    url: 'https://www.linkedin.com/in/mateusz-dabrowski-pl/',
    cta: <>Let's Connect</>,
    moreUrl: './sites/about-me/',
    moreCta: <>Learn more »</>,
};

/* The newsletter is the channel with the most reliable reach, so its box
   carries the only filled button on the page. */
const newsletter = {
    title: <>Stay in the loop</>,
    description: <>Get notified about new content, Salesforce Marketing, Data and AI news, and the occasional MarTech find. No fixed cadence.</>,
    url: './sites/newsletter/',
    cta: <>Subscribe</>,
};

/* Newest things on the site, hand-curated. Docs ship a few times a year and
   apps more often, so one mixed list stays fresh where a docs-only one would
   not. WhatsNew shows at most two app rows, so a run of app releases cannot
   push the docs out. Never list a doc with draft: true - the dev server renders drafts, the
   production build does not, so the link would 404 on the live site. */
const whatsNew = [
    {
        date: '2026-11-20',
        kind: 'App',
        title: 'Shelf 1.2',
        url: '/shelf/',
        description: 'The small things you keep retyping, encrypted on your device and one tap from your clipboard. New: an Expiring section for what runs out in the next three days, a shorter long-press menu, a layout made for iPhone Duo with your code beside the list, and arrival reminders that put the door code in their title, on iPhone, iPad, Mac and Apple Watch.',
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
    {
        date: '2026-11-12',
        kind: 'Doc',
        title: 'Data 360 Credit Consumption Alerts',
        url: '/docs/salesforce/data-360/config/credit-consumption-alerts/',
        description: 'Burn now, pay later. Data 360 warns you only after half of your credits are gone. Get alerted earlier, and against the month of your contract.',
    },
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
        url: 'https://diagramforce.com',
        description: 'Free Salesforce diagramming in your browser, plus a Claude skill that turns your org\'s metadata into editable diagrams. New: Venn diagrams that show which rows a SQL join returns, multiple improvements to complex diagram readability, and Claude skill enhancements worth updating to.',
    },
    {
        date: '2026-10-28',
        kind: 'App',
        title: 'Slot 1.7',
        url: '/slot/',
        description: 'Slot works with all your Google and Microsoft accounts in one place. New: meeting and document links from any app open as the right account, idle tabs give their memory back, and Diagramforce\'s Google Drive file picker works inside Slot on macOS 27.2.',
    },
    {
        date: '2026-10-21',
        kind: 'Doc',
        title: 'MCE SQL Errors',
        url: '/docs/salesforce/marketing-cloud-engagement/sql/sql-errors/',
        description: 'Only SELECT queries are valid. What each Marketing Cloud Engagement SQL error means, and how to fix the query behind it.',
    },
    {
        date: '2026-10-12',
        kind: 'Doc',
        title: 'MCE SQL Window Functions',
        url: '/docs/salesforce/marketing-cloud-engagement/sql/sql-window-functions/',
        description: 'A row with a view. Deduplicate with PARTITION BY and ROW_NUMBER, build top N lists and measure the days between orders in MCE SQL, all without losing a row.',
    },
    {
        date: '2026-10-10',
        kind: 'Doc',
        title: 'MCE SQL JSON Functions',
        url: '/docs/salesforce/marketing-cloud-engagement/sql/sql-json-functions/',
        description: 'Salesforce\'s SQL Reference never mentions JSON, yet MCE SQL reads, changes and builds it - and one broken payload can stop the whole query.',
    },
    {
        date: '2026-09-25',
        kind: 'Doc',
        title: 'MCE MobilePush Data Views',
        url: '/docs/salesforce/marketing-cloud-engagement/config/mobile-push-data-views/',
        description: 'Push past the docs. The undocumented MobilePush Data Views in MCE, what their values mean and where push engagement data lives.',
    },
    {
        date: '2026-09-04',
        kind: 'App',
        title: 'Shelf 1.0',
        url: '/shelf/',
        description: 'New app. The small things you keep retyping, encrypted on your device, synced through iCloud, one tap from your clipboard.',
    },
    {
        date: '2026-08-07',
        kind: 'Doc',
        title: 'MC Next Business Units',
        url: '/docs/salesforce/marketing-cloud/config/business-units/',
        description: 'Business Units reuse an MCE name for a new Data Space architecture - with decisions you can\'t undo.',
    },
    {
        date: '2026-07-18',
        kind: 'Doc',
        title: 'MC Next IP Warming & Deliverability',
        url: '/docs/salesforce/marketing-cloud/config/ip-warming-deliverability/',
        description: 'MCN automates IP warming, not your deliverability work. What\'s automatic, what isn\'t, and where to watch.',
    },
    {
        date: '2026-07-08',
        kind: 'Doc',
        title: 'MCP Serverside Code Properties',
        url: '/docs/salesforce/marketing-cloud-personalization/serverside-code-properties/',
        description: 'Build your marketers\' dream campaign configuration UI in Marketing Cloud Personalization.',
    },
    {
        date: '2026-02-16',
        kind: 'Doc',
        title: 'MCE SQL Debugging All Contacts',
        url: '/docs/salesforce/marketing-cloud-engagement/sql/snippets/sql-debugging-all-contacts/',
        description: 'Clean up your MCE Contacts before they clean up your wallet. Step-by-step guide to identifying subscriber issues.',
    },
];

/* Dated things that expire: listed at the top of What's new until the day
   is over, then dropped. Past entries stay as a record. */
const events = [
    {
        title: 'Salesforce World Tour Essentials',
        date: '2024-06-19',
        place: 'Warszawa, Poland',
        description: 'A perfect place to discuss how businesses can transform multi-channel marketing with Salesforce Marketing Cloud Engagement and Real-Time Personalization.',
        url: 'https://invite.salesforce.com/world-tour-essentials-warszawa-2024/pwc',
    },
    {
        title: 'Insider Insights: Why SFMC Experts Share Their Top Content',
        date: '2024-09-05',
        place: 'Online',
        description: 'Join to hear multiple Marketing Cloud Engagement content creators talk about their tips, tricks and motivations for sharing knowledge via blogs and videos.',
        url: 'https://trailblazercommunitygroups.com/events/details/salesforce-salesforce-marketing-cloud-developers-group-presents-insider-insights-why-sfmc-experts-share-their-top-content/',
    },
    {
        title: 'Salesforce CRM in Journey Builder with Marketing Cloud Connect',
        date: '2024-09-10',
        place: 'Online',
        description: 'The Journey Builder Deep Dive series covers the advanced features of the Journey Builder. This session will focus on the JB MCC integration features, use cases and gotchas.',
        url: 'https://trailblazercommunitygroups.com/events/details/salesforce-salesforce-marketer-group-marketing-cloud-phoenix-united-states-presents-journey-builder-deep-dive-session-2-salesforce-crm-in-your-journeys-with-mc-connect/',
    },
    {
        title: 'From Salesforce to Agentforce: New Agentic World',
        date: '2024-12-03',
        place: 'Warszawa, Poland',
        description: 'Architect Community Group session covering the Agentforce. Learn about differences between a Chatbot, Einstein Copilot and Agentforce, purpose of the Data Cloud in the new Salesforce AI move and what can Agents can bring to the market.',
        url: 'https://trailblazercommunitygroups.com/events/details/salesforce-salesforce-architect-group-warsaw-poland-presents-od-salesforce-do-agentforce-ai-w-praktyce/',
    },
    {
        title: 'From Salesforce to Agentforce: The good, the bad, and the future',
        date: '2025-03-28',
        place: 'Wrocław, Poland',
        description: 'Polish Dreamin\' session covering Agentforce. Learn about differences between a Chatbot, Einstein Copilot and Agentforce, purpose of the Data Cloud in the new Salesforce AI move and what can Agents can bring to the market.',
        url: 'https://www.coffeeforce.pl/dreamin',
    },
    {
        title: 'Agentforce World Tour',
        date: '2026-05-27',
        place: 'Warszawa, Poland',
        description: 'A perfect place to discuss how businesses can transform multi-channel marketing with Salesforce Marketing Cloud Engagement and Real-Time Personalization.',
        url: 'https://invite.salesforce.com/agentforce-world-tour-warsaw-26/coffeeforce',
    },
    {
        title: 'MC Next Consultant Bootcamp: Analytics & Performance Insights',
        date: '2026-10-20',
        place: 'Online',
        description: 'Day 5 of the Marketing Cloud Next Consultant Bootcamp series, this session will cover Analytics & Performance Insights part of the Exam. Learn how to leverage data and insights to optimize your marketing strategies and drive better results.',
        url: 'https://trailblazercommunitygroups.com/events/details/salesforce-salesforce-global-bootcamp-group-virtual-presents-marketing-cloud-next-consultant-bootcamp-day-5/',
    },
    {
        title: 'MC Next Consultant Bootcamp: Ask Me Anything',
        date: '2026-10-30',
        place: 'Online',
        description: 'Day 7 of the Marketing Cloud Next Consultant Bootcamp series, this session will be the closing AMA session. Get your exam questions answered by the bootcamp speakers and get ready to become certified Marketing Cloud Next Consultant.',
        url: 'https://trailblazercommunitygroups.com/events/details/salesforce-salesforce-global-bootcamp-group-virtual-presents-marketing-cloud-next-consultant-bootcamp-day-7/',
    },
];

const feedMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Today's date as YYYY-MM-DD in local time. Comparing ISO strings keeps an
 * event listed through its own day and needs no timezone arithmetic.
 *
 * @return {string} Today as YYYY-MM-DD.
 */
function todayIso() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${month}-${day}`;
}

/**
 * Formats a YYYY-MM-DD string as "12 Sep 2026" (UK order) without going through Date,
 * so server and client render the same text whatever their timezone.
 *
 * @param {string} isoDate - Date as YYYY-MM-DD.
 * @return {string} The formatted date.
 */
function formatFeedDate(isoDate) {
    const [year, month, day] = isoDate.split('-');
    return `${Number(day)} ${feedMonths[Number(month) - 1]} ${year}`;
}

/**
 * Renders the left column as two stacked panels: about me (photo, intro,
 * connect button) growing to fill the column, and a smaller newsletter box
 * with its subscribe button underneath.
 *
 * @param {Object} about - imageUrl, title, description, url, cta.
 * @param {Object} newsletter - title, description, url, cta.
 * @return {JSX.Element} The rendered column.
 */
function AboutColumn({ about, newsletter }) {
    const imgUrl = useBaseUrl(about.imageUrl);
    return (
        <div className={clsx('col col--4', styles.panelCol, styles.panelStack)}>
            <div className={clsx(styles.panel, styles.aboutPanel)}>
                <img className={styles.aboutImage} src={imgUrl} alt="Mateusz Dąbrowski" />
                <h2 className={styles.panelHeading}>{about.title}</h2>
                <p>{about.description}</p>
                <div className={styles.buttons}>
                    <Link
                        className='button button--outline button--block button--secondary button--lg shadow--md'
                        to={about.url}
                    >
                        {about.cta}
                    </Link>
                </div>
                <Link className={styles.aboutMoreLink} to={about.moreUrl}>
                    {about.moreCta}
                </Link>
            </div>
            <div className={clsx(styles.panel, styles.newsletterPanel)}>
                <h2 className={styles.panelHeading}>{newsletter.title}</h2>
                <p className={styles.newsletterPitch}>{newsletter.description}</p>
                <div className={styles.buttons}>
                    <Link className={clsx('button button--block button--lg shadow--md', styles.newsletterButton)} to={newsletter.url}>
                        {newsletter.cta}
                    </Link>
                </div>
            </div>
        </div>
    );
}

/**
 * A wide search box above the panels. It is not a second DocSearch: that would
 * bind Cmd+K twice and open two modals. It clicks the navbar's Search button,
 * so the index, the results and the shortcut stay the same as the navbar's.
 *
 * @return {JSX.Element} The search box.
 */
function HomeSearch() {
    // DocSearch shows Ctrl on everything but Apple devices; this matches it
    // after hydration, so the static HTML and the first render agree.
    const [modifier, setModifier] = useState('⌘');
    useEffect(() => {
        if (!/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform)) setModifier('Ctrl');
    }, []);
    const openSearch = () => document.querySelector('.navbar .DocSearch-Button')?.click();
    return (
        <button type="button" className={styles.searchBox} onClick={openSearch} aria-label="Search the docs">
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M14.386 14.386l4.088 4.088-4.088-4.088c-2.94 2.94-7.707 2.94-10.647 0-2.94-2.94-2.94-7.707 0-10.647 2.94-2.94 7.707-2.94 10.647 0 2.94 2.94 2.94 7.707 0 10.647z" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span>Search docs, SQL functions and Data Views</span>
            <kbd>{modifier}</kbd>
            <kbd>K</kbd>
        </button>
    );
}

/* The main doc categories, under the search box. The navbar's Docs & Snippets
   menu lists them too, but the home page otherwise shows single articles only,
   not how much ground the docs cover. Every tile names its platform, as the
   same topic can exist on several (AMPScript runs in MC Next too, and the docs
   cover only MCE's). Data Views is the one tile that opens an article, not a
   category: the Data Views pages took a quarter of all page views from
   4 October to 3 November 2026, and System Data Views lists the others. MCP stands for MC Personalization here, although it now
   also reads as the Model Context Protocol: the full name left the eighth tile too little room on one row. */
const topics = [
    { platform: 'MC Next', label: 'Config', to: '/docs/category/salesforce/marketing-cloud/config' },
    { platform: 'MCE', label: 'Data Views', to: '/docs/salesforce/marketing-cloud-engagement/config/system-data-views' },
    { platform: 'MCE', label: 'SQL', to: '/docs/category/salesforce/marketing-cloud-engagement/sql' },
    { platform: 'MCE', label: 'SSJS', to: '/docs/category/salesforce/marketing-cloud-engagement/ssjs' },
    { platform: 'MCE', label: 'Config', to: '/docs/category/salesforce/marketing-cloud-engagement/config' },
    { platform: 'MCP', label: 'All docs', to: '/docs/category/salesforce/marketing-cloud-personalization/' },
    { platform: 'Data 360', label: 'Config', to: '/docs/category/salesforce/data-360/config' },
    { platform: 'Salesforce', label: 'FAQ', to: '/sites/category/faq' },
];

/**
 * Renders the topic tiles under the search box, one per doc category, each
 * with its platform above the topic.
 *
 * @param {Array} topics - Entries with platform, label and to.
 * @return {JSX.Element} The rendered tiles.
 */
function HomeTopics({ topics }) {
    return (
        <nav className={styles.topics} aria-label="Browse by topic">
            <ul className={styles.topicsList}>
                {topics.map((topic) => (
                    <li key={topic.to}>
                        <Link className={styles.topicTile} to={topic.to}>
                            <span className={styles.topicPlatform}>{topic.platform}</span>
                            <span className={styles.topicLabel}>{topic.label}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

/**
 * Renders the What's new panel. Upcoming events come first and drop out once
 * their day has passed; the newest released items fill the remaining rows.
 * Both run newest first, so the whole list reads in one date order. The row budget is fixed so the panel
 * keeps its height next to the about panel whether or not an event is on.
 * Apps ship far more often than docs, so released apps get at most maxApps
 * rows and docs fill the rest. Older app releases still show in the Apps section.
 *
 * @param {Array} items - Released entries with date, kind, title, url, description.
 * @param {Array} upcoming - Event entries with date, title, place, url, description.
 * @param {number} limit - How many rows to show in total.
 * @param {number} maxApps - How many of those rows apps may take.
 * @return {JSX.Element} The rendered panel.
 */
function WhatsNew({ items, upcoming = [], limit = 6, maxApps = 2 }) {
    const { siteConfig: { customFields = {} } = {} } = useDocusaurusContext();
    // The static HTML lists the events still ahead on the day of the build, and
    // the first browser render must match it. After that the list follows the
    // visitor's own day, so an event that has passed since the build drops out
    // and the next release fills its row.
    const [today, setToday] = useState(customFields.buildDate);
    useEffect(() => setToday(todayIso()), []);
    const events = upcoming
        .filter((event) => event.date >= today)
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((event) => ({ ...event, kind: 'Event' }));
    let appRows = 0;
    const released = [...items]
        .sort((a, b) => b.date.localeCompare(a.date))
        .filter((item) => item.kind !== 'App' || appRows++ < maxApps);
    const rows = [...events, ...released].slice(0, limit);
    return (
        <div className={clsx('col col--8', styles.panelCol)}>
            <div className={styles.panel}>
                <h2 className={styles.panelHeading}>What's new</h2>
                <ul className={styles.feed}>
                    {rows.map((item) => (
                        <li key={item.url + item.date} className={styles.feedItem}>
                            <p className={styles.feedMeta}>
                                <span className={clsx(styles.feedKind, styles[`feedKind${item.kind}`])}>
                                    {item.kind}
                                </span>
                                <time dateTime={item.date}>{formatFeedDate(item.date)}</time>
                                {item.place && <span>{item.place}</span>}
                            </p>
                            <div>
                                <Link className={clsx(styles.feedTitle, 'offsite-marker')} to={item.url}>
                                    {item.title}
                                </Link>
                                <p className={styles.feedDescription}>{item.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

/**
 * Renders a card component used for tools, categories and articles.
 *
 * @param {string} title - The title of the card.
 * @param {string} url - The URL of the card.
 * @param {string} description - The description of the card.
 * @param {Array} tags - The tags for the card.
 * @param {string} cta - The call to action text.
 * @param {string} colSize - The column size class (e.g. 'col--3', 'col--6').
 * @param {string} variant - Style variant ('card' for default, 'tool' for tool cards).
 * @return {JSX.Element} The rendered card component.
 */
function Card({ title, url, description, tags, cta, imageUrl, githubUrl, articleUrl, appStoreUrl, badge, compact, colSize = 'col--3', variant = 'card' }) {
    const isToolVariant = variant === 'tool';
    const imgPng = useBaseUrl(imageUrl);
    const imgWebp = useBaseUrl(imageUrl?.replace(/\.png$/, '.webp'));
    return (
        <div className={clsx('col', colSize)}>
            <div className={clsx('card', styles.card, isToolVariant && styles.toolCard, compact && styles.toolCardCompact)}>
                {isToolVariant && imgPng && (
                    <div className={styles.toolImageWrapper}>
                        {badge && <span className={styles.toolBadge}>{badge}</span>}
                        <Link to={url}>
                            <picture>
                                <source srcSet={imgWebp} type="image/webp" />
                                <img
                                    className={styles.toolImage}
                                    src={imgPng}
                                    alt={title}
                                    loading="lazy"
                                    width={1200}
                                    height={675}
                                />
                            </picture>
                        </Link>
                    </div>
                )}
                <div className='card__header'>
                    <Link className={styles.cardTitle} to={url}>
                        <strong>{title}</strong>
                    </Link>
                    <p className={styles.cardTags}>
                        {tags.map((tag, idx) => (
                            <span key={idx}>#{tag}{idx < tags.length - 1 ? ' ' : ''}</span>
                        ))}
                    </p>
                </div>
                <div className='card__body'>{description}</div>
                <div className='card__footer'>
                    {isToolVariant ? (
                        <div className={styles.toolFooter}>
                            <div className={styles.toolButtons}>
                                <Link className='button button--outline button--primary' to={url}>
                                    {cta}
                                </Link>
                                {articleUrl && (
                                    <Link className='button button--outline button--secondary' to={articleUrl}>
                                        Learn more
                                    </Link>
                                )}
                            </div>
                            {appStoreUrl && (
                                <Link className={styles.toolGithubLink} to={appStoreUrl}>
                                    View in App Store »
                                </Link>
                            )}
                            {githubUrl && (
                                <Link className={styles.toolGithubLink} to={githubUrl}>
                                    View on GitHub »
                                </Link>
                            )}
                        </div>
                    ) : (
                        <Link className={styles.cardLink} to={url}>
                            {cta}
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}

/**
 * Renders the Home component with various metadata and sections.
 *
 * @return {JSX.Element} The rendered Home component.
 */
function Home() {
    const { siteConfig: { customFields = {} } = {} } = useDocusaurusContext();

    return (
        <>
            {/* Author, theme colour, canonical, og:url and the icons come from the
                site config for every page. Layout only takes title and description,
                so the share image and keywords go through PageMetadata, which makes
                the image URL absolute for og:image and twitter:image alike. */}
            <PageMetadata image="img/logotyp-og.png" keywords={customFields.keywords} />
            <Head>
                <meta property="og:image:type" content="image/png" />
                <meta property="og:image:width" content="1500" />
                <meta property="og:image:height" content="1500" />
                <meta property="og:type" content="website" />
            </Head>

            <Layout title="Automate Marketing Automation" description={customFields.description}>
                <main>
                    <Hero />

                    <section className={clsx(styles.section, styles.sectionAlt)}>
                        <div className="container">
                            <HomeSearch />
                            <HomeTopics topics={topics} />
                            <div className="row">
                                <AboutColumn about={about} newsletter={newsletter} />
                                <WhatsNew items={whatsNew} upcoming={events} />
                            </div>
                        </div>
                    </section>

                    {highlightedArticles && highlightedArticles.length > 0 && (
                        <section className={clsx(styles.section, styles.sectionDark)}>
                            <div className="container">
                                <h2 className={clsx(styles.sectionHeading, styles.sectionHeadingDark)}>
                                    Most popular docs & snippets
                                </h2>
                                <div className={clsx('row', styles.popularRow)}>
                                    {highlightedArticles.map((props, idx) => (
                                        <Card key={idx} {...props} />
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}
                    {apps && apps.length > 0 && (
                        <section className={clsx(styles.section, styles.sectionAlt)}>
                            <div className="container">
                                <h2 className={styles.sectionHeading}>
                                    Apps
                                </h2>
                                <div className={clsx('row', styles.centeredRow)}>
                                    {/* Full-width rows alternate their image side, so two
                                        free tools in a row read as a pair. */}
                                    {apps.filter((app) => app.layout !== 'card').map((props, idx) => (
                                        <AppRow key={idx} {...props} reverse={idx % 2 === 1} />
                                    ))}
                                    <AppCarousel label="App Store apps" apps={apps.filter((app) => app.layout === 'card')} rotate />
                                </div>
                            </div>
                        </section>
                    )}

                </main>
            </Layout>
        </>
    );
}

export default Home;