/**
 * The What's new page: every article of What's new and the newest release
 * of each app, newest first. The homepage panel shows the newest six and its
 * "See all" leads here.
 *
 * It looks like the site's other standalone pages (Newsletter, About): the
 * big title, the lead under it and an 800px column, with no card around the
 * list. It is not one of them (they are docs under /sites/), so it borrows
 * their markup: the title rule in custom.css is "article header > h1" and the
 * lead's is the id in src/components/styles.module.css.
 *
 * It is also the preview of the RSS and Atom feeds (plugins/whats-new-feed).
 * They carry these rows in this order, each with this title, date, text and
 * link, and also each app's older releases, which this page leaves out (the
 * author, 14 December 2026: one row per app, as before). A feed entry of an
 * app adds the release notes, which only the app's own page shows. The link to
 * the feed shows once the feed is on. On the dev server it shows either way,
 * with a note that says whether the feed is on and how to switch it.
 */
/* eslint-disable import/no-unresolved */
import React from 'react';
import clsx from 'clsx';

import Layout from '@theme/Layout';
import { usePluginData } from '@docusaurus/useGlobalData';
import { FeedRows, newestPerApp, whatsNewEntries } from '@site/src/components/WhatsNewFeed';

import lead from '@site/src/components/styles.module.css';
import styles from './styles.module.css';

const description = 'New docs and the latest app releases on mateuszdabrowski.pl, newest first.';

// The rows this page shows: every article, and each app's newest release.
const pageRows = newestPerApp(whatsNewEntries);

/** The RSS mark (Simple Icons, CC0), in the brand amber: it is orange everywhere else too. */
function RssMark() {
    return (
        <svg className={styles.rssMark} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19.199 24C19.199 13.467 10.533 4.8 0 4.8V0c13.165 0 24 10.835 24 24h-4.801zM3.291 17.415a3.3 3.3 0 0 1 3.293 3.295A3.303 3.303 0 0 1 3.283 24C1.47 24 0 22.526 0 20.71s1.475-3.294 3.291-3.295zM15.909 24h-4.665c0-6.169-5.075-11.245-11.244-11.245V8.09c8.727 0 15.909 7.184 15.909 15.91z" />
        </svg>
    );
}

export default function WhatsNewPage() {
    const { publish = false, rss, atom, title: feedTitle, description: feedDescription } = usePluginData('whats-new-feed') ?? {};
    const onDevServer = process.env.NODE_ENV !== 'production';
    return (
        <Layout title="What's new" description={description}>
            <main className={clsx('container padding-top--md padding-bottom--lg', styles.whatsNewPage)}>
                <article>
                    <div className="markdown">
                        <header>
                            <h1>What's new</h1>
                        </header>
                        <p id={lead.leadText}>Every new doc and the latest release of each app, newest first.</p>
                        {onDevServer && (
                            <div className={styles.feedStatus}>
                                <span className={styles.feedStatusLabel}>Dev server only</span>
                                {publish ? (
                                    <>
                                        The feed is on. The production build writes <code>{rss}</code> and <code>{atom}</code> with
                                        the {pageRows.length} rows below and {whatsNewEntries.length - pageRows.length} older app releases, {whatsNewEntries.length} in all,
                                        and every page names both. The dev server does not write them.
                                    </>
                                ) : (
                                    <>
                                        The feed is off. No feed file is built, and the two RSS links you see are on the dev server only.
                                        Once the feed is on, it carries the {pageRows.length} rows below and {whatsNewEntries.length - pageRows.length} older
                                        app releases, each with its title, date, text and link. To turn it on, set <code>whatsNewFeedOn</code> to <code>true</code> at the top
                                        of <code>docusaurus.config.js</code>.
                                    </>
                                )}
                                {/* The two texts a feed reader shows for the feed itself. No page shows them. */}
                                <span className={styles.feedStatusLine}>Feed title: {feedTitle}</span>
                                <span className={styles.feedStatusLine}>Feed description: {feedDescription}</span>
                            </div>
                        )}
                        {/* A plain anchor: the feed is a file, not a page, and the
                            build's broken-link check knows pages only. */}
                        {(publish || onDevServer) && (
                            <div className={styles.feedSubscribe}>
                                <a className={styles.cardLink} href={rss}>
                                    <RssMark />
                                    <span>Subscribe via RSS</span>
                                </a>
                            </div>
                        )}
                        <div className={styles.whatsNewList}>
                            <FeedRows rows={pageRows} />
                        </div>
                    </div>
                </article>
            </main>
        </Layout>
    );
}
