/**
 * WhatsNewFeed.jsx
 *
 * The rows of a What's new list: a tag and a date on the left, a title and a
 * line of text on the right. The homepage panel shows six of them
 * (src/pages/index.js) and the What's new page all (src/pages/whats-new.js).
 *
 * whatsNewEntries is every row, newest first, as plugins/whats-new-feed
 * prepared it from src/data/whatsNew.mjs: article rows with the article's own
 * title and lead, and one row per app. The feeds are written from the same
 * rows.
 */
/* eslint-disable import/no-unresolved */
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import entries from '@generated/whats-new-feed/default/entries.json';
import styles from '@site/src/pages/styles.module.css';

export const whatsNewEntries = entries;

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
 * An app's text says what the app is, then what the release brought: "The
 * small things you keep retyping... New: an Expiring section...". The row
 * shows the second part on its own line. Text without " New: " stays whole.
 * A feed entry's body breaks at the same place (lines in
 * plugins/whats-new-feed/feeds.js): change both together.
 *
 * @param {string} description - A row's text.
 * @return {Array} One or two lines.
 */
function splitNews(description) {
    const at = description.indexOf(' New: ');
    return at < 0 ? [description] : [description.slice(0, at), description.slice(at + 1)];
}

/**
 * @param {Array} rows - Entries with date, kind, title, url and description. An
 *   event also has a place. An entry with an id gets it as its anchor.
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
                        {splitNews(item.description).map((line) => (
                            <p key={line} className={styles.feedDescription}>{line}</p>
                        ))}
                    </div>
                </li>
            ))}
        </ul>
    );
}
