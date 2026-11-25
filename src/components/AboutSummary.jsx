/**
 * AboutSummary.jsx
 *
 * The short-form pieces of the About Me page, all derived from the shared
 * timeline data so the summary can never drift from the record:
 *   - AboutStats:      the numbers strip (years, projects, industries, ...)
 *   - CredentialList:  certifications, newest first, linked where a PDF exists
 *   - SpeakingList:    talks, newest first, in the homepage feed's layout
 *   - IndustryList:    industries delivered in, from the project entries
 *   - YearsSince:      a count of years as a word, for the page's prose
 *   - AboutJsonLd:     schema.org Person markup for search engines and LLMs
 */
import React from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import styles from './AboutMe.module.css';
import feed from '../pages/styles.module.css';
// Doc pages name this Person as author by @id (plugins/structured-data).
import { PERSON_ID, PERSON_NAME, PROFILE_URL } from '../data/person';

const SAME_AS = [
  'https://www.linkedin.com/in/mateusz-dabrowski-pl/',
  'https://github.com/MateuszDabrowski',
  'https://www.salesforce.com/trailblazer/madabrowski',
];

/** Newest first by the entry's effective date. */
function byDateDesc(a, b) {
  return (b.date || b.startDate || '').localeCompare(a.date || a.startDate || '');
}

function year(event) {
  return (event.date || event.startDate || '').slice(0, 4);
}

/** Whole years from a YYYY-MM date to today. */
function wholeYearsSince(start) {
  const [y, m] = start.split('-').map(Number);
  const now = new Date();
  return now.getFullYear() - y - (now.getMonth() + 1 < m ? 1 : 0);
}

/** Whole years between the first job or project in the data and today. */
function yearsSince(events) {
  const first = events
    .filter((e) => e.icon === 'Project' || e.icon === 'Position')
    .map((e) => e.startDate || e.date)
    .filter(Boolean)
    .sort()[0];
  return first ? wholeYearsSince(first) : 0;
}

const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/** A number under 100 as a word, the way the page's prose writes numbers. */
function numberWord(n) {
  if (n < 20) return ONES[n];
  const ones = n % 10;
  return ones ? `${TENS[Math.floor(n / 10)]}-${ONES[ones]}` : TENS[Math.floor(n / 10)];
}

/**
 * A count of years as a word in the page's prose ("Twelve years in MarTech"),
 * computed the way the numbers strip computes its own, so the two agree and
 * neither goes stale. With `eventId` it counts from that entry's date; without
 * one, from the first job or project in the data.
 */
export function YearsSince({ events, eventId, capital = false }) {
  const start = eventId ? events.find((e) => e.id === eventId) : null;
  if (eventId && !start) throw new Error(`YearsSince: no timeline entry with the id "${eventId}"`);
  const years = start ? wholeYearsSince(start.startDate || start.date) : yearsSince(events);
  const word = years < 100 ? numberWord(years) : String(years);
  return <>{capital ? word.charAt(0).toUpperCase() + word.slice(1) : word}</>;
}

function unique(events, key) {
  return new Set(events.flatMap((e) => e[key] || []));
}

/**
 * Platforms and industries count only what was delivered on a project;
 * a certification alone does not make a platform "worked on".
 */
export function AboutStats({ events }) {
  const projects = events.filter((e) => e.icon === 'Project' && e.industry);
  const stats = [
    { value: `${yearsSince(events)}+`, label: 'Years in MarTech' },
    { value: projects.length, label: 'Projects' },
    { value: unique(projects, 'industry').size, label: 'Industries' },
    { value: unique(projects, 'platform').size, label: 'Platforms' },
    { value: events.filter((e) => e.icon === 'Certification').length, label: 'Certifications' },
    { value: events.filter((e) => e.icon === 'SpeakingEvent').length, label: 'Talks' },
  ];
  return (
    <div className={styles.statsStrip}>
      {stats.map(({ value, label }) => (
        <div key={label} className={styles.metric}>
          <span className={styles.metricValue}>{value}</span>
          <span className={styles.metricLabel}>{label}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Certifications as chip rows, one row per issuer - Salesforce first, then
 * the rest by count - newest first within a row. The issuer is in the row
 * heading, so its name is dropped from each chip.
 */
export function CredentialList({ events }) {
  const certs = events.filter((e) => e.icon === 'Certification').sort(byDateDesc);
  const groups = new Map();
  certs.forEach((c) => {
    if (!groups.has(c.organisation)) groups.set(c.organisation, []);
    groups.get(c.organisation).push(c);
  });
  const ordered = [...groups.entries()].sort(([a, la], [b, lb]) => {
    if (a === 'Salesforce') return -1;
    if (b === 'Salesforce') return 1;
    return lb.length - la.length || a.localeCompare(b);
  });
  return (
    <div>
      {ordered.map(([issuer, items]) => (
        <div key={issuer} className={styles.credentialGroup}>
          <h4 className={styles.credentialIssuer}>
            {issuer} <span className={styles.summaryMeta}>({items.length})</span>
          </h4>
          <div className={styles.credentialChips}>
            {items.map((c) => {
              const label = c.title.startsWith(`${issuer} `) ? c.title.slice(issuer.length + 1) : c.title;
              const chip = (
                <>
                  {label} <span className={styles.credentialYear}>{year(c)}</span>
                </>
              );
              return c.url ? (
                <Link key={c.id} className={clsx(styles.credentialChip, 'no-offsite-marker')} to={c.url}>{chip}</Link>
              ) : (
                <span key={c.id} className={styles.credentialChip}>{chip}</span>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Talks in the homepage feed's grammar: format chip and year on the left,
 *  title, organiser and one line on the right. */
export function SpeakingList({ events }) {
  const talks = events.filter((e) => e.icon === 'SpeakingEvent').sort(byDateDesc);
  return (
    <ul className={feed.feed}>
      {talks.map((t) => (
        <li key={t.id} className={feed.feedItem}>
          <p className={feed.feedMeta}>
            <span className={clsx(feed.feedKind, t.format === 'Webinar' && feed.feedKindApp)}>
              {t.format || 'Talk'}
            </span>
            <span>{year(t)}</span>
          </p>
          <div>
            {t.url ? (
              <Link className={feed.feedTitle} to={t.url}>{t.title}</Link>
            ) : (
              <span className={feed.feedTitle}>{t.title}</span>
            )}
            {/* Who hosted it: an amber @ and the name in monospace, the way a
                hashtag has its amber #. */}
            <span className={styles.talkPlace}><span className={styles.talkPlaceAt}>@</span>{t.organisation}</span>
            {t.description && <p className={feed.feedDescription}>{t.description}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * Projects by industry, from the project entries: one tile per industry,
 * the ones with the most projects first. The point is the breadth, so a tile
 * is the industry's name and nothing else. The counts are not shown: eight of
 * twelve were "1", and the numbers strip above already gives the totals.
 */
export function IndustryList({ events }) {
  const projects = events.filter((e) => e.icon === 'Project' && e.industry);
  const counts = new Map();
  projects.forEach((pr) => {
    pr.industry.forEach((ind) => counts.set(ind, (counts.get(ind) || 0) + 1));
  });
  const rows = [...counts.entries()].sort(([a, ca], [b, cb]) => cb - ca || a.localeCompare(b));
  return (
    <div className={styles.industryGrid}>
      {rows.map(([name]) => (
        <div key={name} className={clsx(styles.metric, styles.industryTile)}>
          <span className={styles.industryName}>{name}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * schema.org Person. Credentials come from the data; the prose fields are
 * the same claims the page makes in text, so a crawler and a reader agree.
 */
export function AboutJsonLd({ events, jobTitle, description, alsoKnows = [], awards = [] }) {
  const certs = events.filter((e) => e.icon === 'Certification').sort(byDateDesc);
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PERSON_NAME,
    url: PROFILE_URL,
    image: 'https://mateuszdabrowski.pl/img/md_profile_icon.png',
    jobTitle,
    description,
    sameAs: SAME_AS,
    award: awards,
    knowsAbout: [...unique(events, 'platform'), ...unique(events, 'technology'), ...alsoKnows],
    hasCredential: certs.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: c.title,
      credentialCategory: 'certification',
      recognizedBy: { '@type': 'Organization', name: c.organisation },
    })),
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'University of Warsaw' }],
  };
  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(person)}</script>
    </Head>
  );
}
