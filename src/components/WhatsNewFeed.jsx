/**
 * WhatsNewFeed.jsx
 *
 * The rows of a What's new list: a tag and a date on the left, a title and a
 * line of text on the right. The homepage panel shows six of them
 * (src/pages/index.js) and the What's new page all (src/pages/whats-new.js).
 *
 * whatsNewEntries is every row, newest first, as plugins/whats-new-feed
 * prepared it from src/data/whatsNew.mjs: article rows with the article's own
 * title and lead, and a row for every app release announced on its day. The
 * feeds are written from the same rows.
 *
 * ReleaseRows is the same list for one app's page: its releases, each with
 * the release notes under it and without the app's intro, which the page
 * around it already gives.
 */
/* eslint-disable import/no-unresolved */
import React, { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import entries from '@generated/whats-new-feed/default/entries.json';
import styles from '@site/src/pages/styles.module.css';

// The rows of the homepage panel, the What's new page and the feeds. A release
// marked history (plugins/whats-new-feed/releases.js) shows on its app's page only.
export const whatsNewEntries = entries.filter((row) => !row.history);

const feedMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Formats a YYYY-MM-DD string as "12 Sep 2026" (UK order) without going through Date,
 * so server and client render the same text whatever their timezone.
 *
 * @param {string} isoDate - Date as YYYY-MM-DD.
 * @return {string} The formatted date.
 */
export function formatFeedDate(isoDate) {
    const [year, month, day] = isoDate.split('-');
    return `${Number(day)} ${feedMonths[Number(month) - 1]} ${year}`;
}

/**
 * Every article row, and of each app only its newest release: the What's new
 * page and the homepage panel show one row per app, as a run of releases of
 * one app would push everything else down. The feeds also carry the app's
 * older releases that were announced on their day.
 *
 * @param {Array} rows - Rows newest first, as whatsNewEntries has them.
 * @return {Array} The rows to show.
 */
export function newestPerApp(rows) {
    const seen = new Set();
    return rows.filter((row) => row.kind !== 'App' || (!seen.has(row.url) && seen.add(row.url)));
}

/**
 * The releases of one app, newest first.
 *
 * @param {string} app - The app's title in src/data/apps.js.
 * @param {number} [limit] - How many to return, all when left out.
 * @return {Array} Its rows.
 */
export function releasesOf(app, limit) {
    const rows = entries.filter((row) => row.kind === 'App' && row.app === app);
    return limit ? rows.slice(0, limit) : rows;
}

/**
 * @param {Array} rows - Entries with date, kind, title, url and description. A
 *   row of whatsNewEntries also has lines, the text under its title: an app's
 *   intro, then its release from "New:". An event has a place. An entry with
 *   an id gets it as its anchor.
 * @return {JSX.Element} The list.
 */
export function FeedRows({ rows }) {
    return (
        <ul className={styles.feed}>
            {rows.map((item) => (
                <li key={item.url + item.date} id={item.id} className={styles.feedItem}>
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
                        {(item.lines ?? [item.description]).map((line) => (
                            <p key={line} className={styles.feedDescription}>{line}</p>
                        ))}
                    </div>
                </li>
            ))}
        </ul>
    );
}

/** A text that may hold links, as the plugin cut it: strings, and { text, to } for a link. */
function Pieces({ of }) {
    return of.map((piece) => (typeof piece === 'string' ? piece : <Link key={piece.to + piece.text} to={piece.to}>{piece.text}</Link>));
}

/**
 * An app's releases on its own page: the date on the left, the title, the
 * summary and the notes on the right. The title is a heading and no link, as
 * the page it would open is this one.
 *
 * The newest open rows show, and a button under them shows five more at a
 * time: "Show 5 more release notes", not "Show all", as the list does not go
 * back to every release of every app (the author, 14 December 2026). Once
 * all show, the button folds the list back. Every row is in the page's HTML,
 * the hidden ones with the hidden attribute, so a search engine or an AI
 * crawler reads the whole history without the click.
 *
 * @param {Array} rows - An app's releases, as releasesOf gives them.
 * @param {number} [open] - How many rows show before the button.
 * @param {number} [step] - How many more rows each press shows.
 * @return {JSX.Element} The list.
 */
export function ReleaseRows({ rows, open = rows.length, step = 5 }) {
    const [shown, setShown] = useState(open);
    const more = rows.length > open;
    const next = Math.min(step, rows.length - shown);
    return (
        <>
            <ul className={styles.feed} id="release-list">
                {rows.map((item, at) => (
                    <li key={item.id} className={styles.feedItem} hidden={at >= shown}>
                        <p className={styles.feedMeta}>
                            <time dateTime={item.date}>{formatFeedDate(item.date)}</time>
                        </p>
                        <div>
                            <h3 className={styles.feedTitle}>{item.title}</h3>
                            <p className={styles.feedDescription}><Pieces of={item.change} /></p>
                            {item.notes.length > 0 && (
                                <ul className={styles.releaseNotes}>
                                    {item.notes.map((note) => <li key={JSON.stringify(note)}><Pieces of={note} /></li>)}
                                </ul>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
            {more && (
                <button
                    type="button"
                    className={styles.releasesToggle}
                    aria-expanded={shown >= rows.length}
                    aria-controls="release-list"
                    onClick={() => setShown(next > 0 ? shown + next : open)}
                >
                    <span>{next > 0 ? `Show ${next} more release ${next === 1 ? 'note' : 'notes'}` : 'Show fewer'}</span>
                </button>
            )}
        </>
    );
}
