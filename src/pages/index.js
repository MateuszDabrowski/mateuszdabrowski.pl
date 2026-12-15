/* eslint-disable import/no-unresolved */
/* eslint-disable react/jsx-props-no-spreading */
import React, { useState, useEffect } from 'react';
import clsx from 'clsx';

import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import { SiteJsonLd } from '@site/src/components/StructuredData';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { PageMetadata } from '@docusaurus/theme-common';
import { popularDocs as highlightedArticles } from '@site/src/data/popularDocs';
import { apps } from '@site/src/data/apps';
import { FeedRows, newestPerApp, whatsNewEntries } from '@site/src/components/WhatsNewFeed';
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
                {/* A paragraph, not a heading: the changing word is hidden from
                    screen readers, so as an h2 it was announced as a heading
                    reading "let = do('our job');". */}
                <p className={styles.heroProjectSubTagline}>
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
                </p>
            </div>
        </div>
    );
}

const about = {
    imageUrl: 'img/md_profile_icon.webp',
    title: <>About me</>,
    description: (
        <>
            Ahoj! I'm Mateusz Dąbrowski - European Salesforce MVP & Architect working on Marketing Automation and AI Agents. I constantly learn about MarTech, process automation, data architecture, agents and custom code and share it here as docs, snippets and apps.
        </>
    ),
    // The About page, not LinkedIn: it has the background, the contact form
    // and the newsletter opt-in, and LinkedIn stays one click away in the navbar.
    url: './sites/about-me/',
    // Not "Learn more", which the feed and the app cards use for their text
    // links, and not "About me" again, which is the heading right above it.
    // Not "See my work" either: it named one section of the nine on that
    // page. The card is the short profile, the page the full one.
    cta: <>Full profile</>,
};

/* Buttons are fills and tags are wires. Blue acts: Subscribe here, and the
   free tools' main buttons in Apps (AppShowcase), which sit beside App Store
   badges. Amber leads to a page to read: the About panel's button. */
const newsletter = {
    // Sling's app icon: the app the newsletter is sent with.
    imageUrl: 'img/apple/sling/Sling_light.webp',
    title: <>Stay in the loop</>,
    description: <>Get notified about new docs, snippets and apps, plus the important stuff in Salesforce MarTech, Data and AI. An email comes only when I have something worth sending.</>,
    url: './sites/newsletter/',
    cta: <>Subscribe</>,
};

/* What's new itself is in src/data/whatsNew.mjs. plugins/whats-new-feed turns
   it into the rows the homepage, the What's new page and the feeds share. */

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
 * Renders the left column as two stacked panels: about me (photo, intro,
 * button to the About page) growing to fill the column, and a smaller newsletter box
 * (Sling's icon, pitch, subscribe button) underneath. Neither button has a shadow
 * of its own: the panel has one, and a second 40px shadow around a button
 * inside it made the outline button and the filled one look unrelated.
 *
 * @param {Object} about - imageUrl, title, description, url, cta.
 * @param {Object} newsletter - imageUrl, title, description, url, cta.
 * @return {JSX.Element} The rendered column.
 */
function AboutColumn({ about, newsletter }) {
    const imgUrl = useBaseUrl(about.imageUrl);
    const newsletterImgUrl = useBaseUrl(newsletter.imageUrl);
    return (
        <div className={clsx('col col--4', styles.panelCol, styles.panelStack)}>
            <div className={clsx(styles.panel, styles.aboutPanel)}>
                <img className={styles.aboutImage} src={imgUrl} alt="Mateusz Dąbrowski" />
                <h2 className={styles.panelHeading}>{about.title}</h2>
                <p>{about.description}</p>
                <div className={styles.buttons}>
                    <Link
                        className={clsx('button button--block button--lg', styles.readButton)}
                        to={about.url}
                    >
                        {about.cta}
                    </Link>
                </div>
            </div>
            <div className={clsx(styles.panel, styles.newsletterPanel)}>
                {/* Decorative: the heading under it says what the box is. */}
                <img className={styles.newsletterImage} src={newsletterImgUrl} alt="" width={256} height={256} loading="lazy" />
                <h2 className={styles.panelHeading}>{newsletter.title}</h2>
                <p className={styles.newsletterPitch}>{newsletter.description}</p>
                <div className={styles.buttons}>
                    <Link className={clsx('button button--block button--lg', styles.newsletterButton)} to={newsletter.url}>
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
 * Apps ship far more often than docs, so each app shows its newest release
 * only, apps get at most maxApps rows and docs fill the rest. An app's every
 * release is on its own page.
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
    // The newest release of each app, and no more than maxApps of them.
    let appRows = 0;
    const released = newestPerApp([...items].sort((a, b) => b.date.localeCompare(a.date)))
        .filter((item) => item.kind !== 'App' || appRows++ < maxApps);
    const rows = [...events, ...released].slice(0, limit);
    return (
        <div className={clsx('col col--8', styles.panelCol)}>
            <div className={styles.panel}>
                <h2 className={styles.panelHeading}>What's new</h2>
                <FeedRows rows={rows} />
                {/* The panel shows the newest six. The What's new page lists
                    every entry, and is what the feeds carry. */}
                <p className={styles.feedFoot}>
                    <Link className={styles.cardLink} to="/whats-new/"><span>See all »</span></Link>
                </p>
            </div>
        </div>
    );
}

/**
 * Renders a doc card in Most popular docs & snippets.
 *
 * @param {string} title - The title of the card.
 * @param {string} url - The URL of the card.
 * @param {string} description - The description of the card.
 * @param {Array} tags - The tags for the card.
 * @param {string} cta - The call to action text.
 * @param {string} colSize - The column size class (e.g. 'col--3', 'col--6').
 * @return {JSX.Element} The rendered card component.
 */
function Card({ title, url, description, tags, cta, colSize = 'col--3' }) {
    return (
        <div className={clsx('col', colSize)}>
            <div className={clsx('card', styles.card)}>
                <div className='card__header'>
                    <Link className={styles.cardTitle} to={url}>
                        <strong>{title}</strong>
                    </Link>
                    <p className={styles.cardTags}>
                        {tags.map((tag, idx) => (
                            <span key={idx}><span className={styles.hash}>#</span>{tag}{idx < tags.length - 1 ? ' ' : ''}</span>
                        ))}
                    </p>
                </div>
                <div className='card__body'>{description}</div>
                <div className='card__footer'>
                    <Link className={styles.cardLink} to={url}>
                        {/* The span carries the marker: see .toolGithubLink. */}
                        <span>{cta}</span>
                    </Link>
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
            <SiteJsonLd description={customFields.description} />

            <Layout title="Automate Marketing Automation" description={customFields.description}>
                <main>
                    <Hero />

                    <section className={clsx(styles.section, styles.sectionAlt)}>
                        <div className="container">
                            <HomeSearch />
                            <HomeTopics topics={topics} />
                            <div className="row">
                                <AboutColumn about={about} newsletter={newsletter} />
                                <WhatsNew items={whatsNewEntries} upcoming={events} />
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