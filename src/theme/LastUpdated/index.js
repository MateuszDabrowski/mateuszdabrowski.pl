/**
 * The "Last updated on" line under every doc. Docusaurus 3.10 formats the date
 * for the locale "en", as Dec 22, 2026. The site writes UK dates, 22 December
 * 2026, so this replaces the theme's component with the date in en-GB and
 * nothing else changed. The locale itself stays "en": the search index and
 * the page language depend on it. Compare it with
 * @docusaurus/theme-classic/lib/theme/LastUpdated after an upgrade.
 */
import React from 'react';
import Translate from '@docusaurus/Translate';
import { ThemeClassNames } from '@docusaurus/theme-common';

// The month in full: en-GB shortens September to "Sept" in some browsers and
// "Sep" in others, and the server's text has to match the browser's.
const DATE = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function LastUpdatedAtDate({ lastUpdatedAt }) {
    const atDate = new Date(lastUpdatedAt);
    return (
        <Translate
            id="theme.lastUpdated.atDate"
            description="The words used to describe on which date a page has been last updated"
            values={{
                date: (
                    <b>
                        <time dateTime={atDate.toISOString()} itemProp="dateModified">
                            {DATE.format(atDate)}
                        </time>
                    </b>
                ),
            }}>
            {' on {date}'}
        </Translate>
    );
}

function LastUpdatedByUser({ lastUpdatedBy }) {
    return (
        <Translate
            id="theme.lastUpdated.byUser"
            description="The words used to describe by who the page has been last updated"
            values={{ user: <b>{lastUpdatedBy}</b> }}>
            {' by {user}'}
        </Translate>
    );
}

export default function LastUpdated({ lastUpdatedAt, lastUpdatedBy }) {
    return (
        <span className={ThemeClassNames.common.lastUpdated}>
            <Translate
                id="theme.lastUpdated.lastUpdatedAtBy"
                description="The sentence used to display when a page has been last updated, and by who"
                values={{
                    atDate: lastUpdatedAt ? <LastUpdatedAtDate lastUpdatedAt={lastUpdatedAt} /> : '',
                    byUser: lastUpdatedBy ? <LastUpdatedByUser lastUpdatedBy={lastUpdatedBy} /> : '',
                }}>
                {'Last updated{atDate}{byUser}'}
            </Translate>
            {process.env.NODE_ENV === 'development' && (
                <div>
                    <small> (Simulated during dev for better perf)</small>
                </div>
            )}
        </span>
    );
}
