/* eslint-disable import/no-unresolved */
import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';

import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ResponsiveImage from '@site/src/components/ResponsiveImage';
import DeviceIcons from '@site/src/components/DeviceIcons';
import { releasesOf } from '@site/src/components/WhatsNewFeed';

import styles from '@site/src/pages/styles.module.css';

// An app's name is a heading for the page outline and looks like the link inside it.
const HEADING_RESET = { margin: 0, font: 'inherit', display: 'contents' };

// The GitHub mark, the same drawing as the navbar's (.header-github-link in
// src/css/custom.css). Inline, so it takes the text colour in both themes.
// It also hovers as the navbar's does: the drawing dims, and icon-tooltip shows
// its aria-label in the site's own tooltip (no title, or the browser adds a second).
const GITHUB_MARK = 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12';

// Where each app runs (platforms in src/data/apps.js) as the icons DeviceIcons draws, the store
// apps' in the order the app pages show them. Since 5 December 2026 a store app shows its devices
// in place of chips that named the systems (tried at the author's word, "it might work better
// then pills with OS names", and kept the same day), and since 16 December 2026 the web tools
// show the icons of their own pages too. The iPhone Duo is not in platforms, so no card shows it.
const DEVICE_OF = { iOS: 'iPhone', iPadOS: 'iPad', macOS: 'Mac', watchOS: 'Apple Watch', Web: 'Web', MCE: 'Marketing Cloud Engagement' };
const SYSTEM_ORDER = ['iOS', 'iPadOS', 'macOS', 'watchOS'];

/** ['a', 'b', 'c'] -> 'a, b and c' */
const inWords = (items) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : items[0]);

/**
 * Where an app runs and its current version: the icons, then "v1.8". A web tool's icon has its
 * platform's short name beside it, as a cloud alone does not say Marketing Cloud Engagement. A
 * sentence says the same for screen readers. The version is the app's newest release in
 * src/data/whatsNew.mjs, the one its page names, and an app with no release yet shows none.
 *
 * @param {string} app - The app's title in src/data/apps.js.
 * @param {string[]} platforms - The app's platforms from src/data/apps.js.
 * @param {string} [className] - The icons' placing.
 * @return {JSX.Element} The row.
 */
function Platforms({ app, platforms, className }) {
    const unknown = platforms.find((platform) => !DEVICE_OF[platform]);
    if (unknown) throw new Error(`AppShowcase: no icon for the platform "${unknown}" of ${app} in src/data/apps.js`);
    const systems = SYSTEM_ORDER.filter((system) => platforms.includes(system));
    const store = systems.length > 0;
    const devices = (store ? systems : platforms).map((platform) => DEVICE_OF[platform]);
    const [latest] = releasesOf(app, 1);
    return (
        <DeviceIcons
            devices={devices}
            className={clsx(styles.cardDevices, className)}
            note={(
                <>
                    {!store && <span className={styles.cardPlatform}>{platforms.join(', ')}</span>}
                    {latest && <span className={styles.cardVersion}>v{latest.version}</span>}
                </>
            )}
        >
            {store ? `For ${inWords(devices)}, on ${inWords(systems)}.` : `Runs in: ${inWords(devices)}.`}
            {latest && ` Version ${latest.version}.`}
        </DeviceIcons>
    );
}

/**
 * Renders one app as a full-width row: image beside the story, where it runs
 * and its version (Platforms above) beside the button, and the store badge
 * where store apps earn one.
 * reverse puts the image on the right, so a page of rows can alternate,
 * subtitle adds a one-sentence summary under the name, highlights a bullet
 * list under the description, fit="contain" shows the whole screenshot
 * where a tall row would otherwise crop it, and showTags={false} drops the
 * hashtags where the subtitle already says it. The badge (FREE) always sits
 * beside the name.
 *
 * The button opens the tool (appUrl), or a place on the app's page (ctaUrl,
 * SQL Studio's deployment guide), or the page itself. A tool with its source
 * on GitHub (githubUrl) shows the GitHub mark beside the button.
 */
export function AppRow({ title, url, appUrl, ctaUrl, description, tags, platforms, cta, imageUrl, githubUrl, appStoreUrl, badge, layout, reverse = false, subtitle, highlights, fit = 'cover', showTags = true, id }) {
    const storeBadge = useBaseUrl('img/apple/appstore.svg');
    // Where the button leads. Anywhere but the top of the app's page, the page
    // gets a "Learn more" link of its own on the left.
    const actionUrl = appUrl ?? ctaUrl ?? url;
    // A store app before its launch day (src/data/apps.js).
    const comingSoon = layout === 'card' && !appStoreUrl;
    return (
        <div className="col col--12" id={id}>
            <div className={clsx(styles.appRow, reverse && styles.appRowReverse)}>
                <div className={clsx(styles.appRowImage, fit === 'contain' && styles.appRowImageContain)}>
                    <Link to={url}>
                        {/* Half the container from 997 px up, full width below. */}
                        <ResponsiveImage src={imageUrl} alt={title} sizes="(max-width: 996px) 100vw, 600px" />
                    </Link>
                </div>
                <div className={styles.appRowBody}>
                    <div className={styles.appRowHeader}>
                        <span className={styles.appRowTitleGroup}>
                            {/* A heading, so the page's outline names every app. HEADING_RESET
                                keeps the look of the link it wraps. */}
                            <h3 style={HEADING_RESET}>
                                <Link className={clsx(styles.cardTitle, styles.appRowTitle)} to={url}>
                                    {title}
                                </Link>
                            </h3>
                            {badge && <span className={styles.titleBadge}>{badge}</span>}
                        </span>
                        {showTags && (
                            <p className={styles.cardTags}>
                                {tags.map((tag, idx) => (
                                    <React.Fragment key={idx}><span className={styles.tag}><span className={styles.hash}>#</span>{tag}</span>{idx < tags.length - 1 ? ' ' : ''}</React.Fragment>
                                ))}
                            </p>
                        )}
                    </div>
                    {subtitle && <p className={styles.appRowSubtitle}>{subtitle}</p>}
                    <p>{description}</p>
                    {highlights && highlights.length > 0 && (
                        <ul className={styles.appRowHighlights}>
                            {highlights.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    )}
                    {/* One grammar for every row: the left side reads, the right
                        side acts - a page link in text style beside the app's own
                        button or its store badge. 'Check it out' used to open the
                        app on one row and a page about it on the next. */}
                    <div className={styles.appRowFooter}>
                        <div>
                            {(appStoreUrl || comingSoon || actionUrl !== url) && (
                                <Link className={styles.toolGithubLink} to={url}>
                                    <span>Learn more »</span>
                                </Link>
                            )}
                        </div>
                        <div className={styles.appRowActions}>
                            <Platforms app={title} platforms={platforms} />
                            {/* The source on GitHub is the mark alone, beside the button.
                                As a second text link it ran straight into "Learn more",
                                and the two read as one underlined line. The mark and the
                                button stay together when the footer wraps on a phone, so
                                the platform takes the line above them. */}
                            <span className={styles.appRowAct}>
                            {githubUrl && (
                                <Link className={clsx(styles.githubMark, 'icon-tooltip')} to={githubUrl} aria-label={`${title} on GitHub`}>
                                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={GITHUB_MARK} /></svg>
                                </Link>
                            )}
                            {appStoreUrl ? (
                                <Link className={styles.appStoreBadge} to={appStoreUrl} aria-label={`Download on the App Store`}>
                                    <img src={storeBadge} alt="Download on the App Store" loading="lazy" />
                                </Link>
                            ) : comingSoon ? (
                                <span className={styles.comingSoon}>Coming soon to the App Store</span>
                            ) : (
                                <Link className={clsx('button', styles.actionButton)} to={actionUrl}>
                                    {cta}
                                </Link>
                            )}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * Renders an app as a stacked card: image on top, then the story, then where
 * it runs with its version, and the same read-left / act-right footer AppRow
 * uses. The devices sit above the footer, not over the image, whose top is
 * full of the app's screens. At the bottom, they line up from card to card.
 * AppCarousel lays the cards out.
 */
export function AppCard({ title, url, description, tags, platforms, imageUrl, cardImageUrl, appStoreUrl, iconUrl }) {
    const storeBadge = useBaseUrl('img/apple/appstore.svg');
    // The app's icon beside its name, styled like the Apps page header's.
    const icon = useBaseUrl(iconUrl ?? '');
    return (
        <div className={styles.appCard}>
            <div className={styles.appCardImage}>
                <Link to={url}>
                    {/* A third of the container from 997 px up, half on a
                        tablet, most of a phone's width. */}
                    <ResponsiveImage src={cardImageUrl ?? imageUrl} alt={title} sizes="(max-width: 576px) 85vw, (max-width: 996px) 50vw, 360px" />
                </Link>
            </div>
            <div className={styles.appCardBody}>
                <h3 style={HEADING_RESET}>
                    <Link className={clsx(styles.cardTitle, styles.appCardTitle)} to={url}>
                        {iconUrl && <img className={styles.appCardIcon} src={icon} alt="" width={40} height={40} />}
                        {title}
                    </Link>
                </h3>
                <p className={styles.cardTags}>
                    {tags.map((tag, idx) => (
                        <React.Fragment key={idx}><span className={styles.tag}><span className={styles.hash}>#</span>{tag}</span>{idx < tags.length - 1 ? ' ' : ''}</React.Fragment>
                    ))}
                </p>
                <p>{description}</p>
                <Platforms app={title} platforms={platforms} className={styles.appCardPlatforms} />
                <div className={clsx(styles.appRowFooter, styles.appCardFooter)}>
                    <Link className={styles.toolGithubLink} to={url}>
                        <span>Learn more »</span>
                    </Link>
                    {appStoreUrl ? (
                        <Link className={styles.appStoreBadge} to={appStoreUrl} aria-label={`Download on the App Store`}>
                            <img src={storeBadge} alt="Download on the App Store" loading="lazy" />
                        </Link>
                    ) : (
                        // The carousel's heading names the App Store, and the
                        // full phrase wrapped "Learn more" at card width.
                        <span className={styles.comingSoon}>Coming soon</span>
                    )}
                </div>
            </div>
        </div>
    );
}

/**
 * Lays the App Store apps out as a row that scrolls sideways under the
 * full-width free web tools: three cards and the edge of a fourth in view on
 * a desktop, two and the edge of a third on a tablet, one and the edge of
 * the next on a phone. The fourth app (Soar) left a card alone on a row of
 * three. Two to a row doubled the section's height and cropped every
 * screenshot to its top two thirds. Scroll snapping handles swipes,
 * trackpads and the arrow keys once the row has focus. The buttons under the
 * row step one card for a mouse. Over the cards they covered text.
 * rotate starts the row at a random app on each visit and keeps the order
 * after it, so every app gets the first place in turn. It runs after
 * hydration, as the static HTML and the first render must agree.
 */
export function AppCarousel({ apps, label, rotate = false }) {
    const track = useRef(null);
    const [edges, setEdges] = useState({ start: true, end: false });
    const [order, setOrder] = useState(apps);

    // Once per visit: the caller passes a new array on every render, so the
    // apps it held at mount are the ones rotated.
    useEffect(() => {
        if (!rotate || apps.length < 2) return;
        const start = Math.floor(Math.random() * apps.length);
        setOrder([...apps.slice(start), ...apps.slice(0, start)]);
    }, []);

    // The browser's snap follows the card it held, so it would open away from
    // the app that won the first place.
    useEffect(() => {
        track.current.scrollLeft = 0;
    }, [order]);

    useEffect(() => {
        const el = track.current;
        const update = () => setEdges({
            start: el.scrollLeft < 2,
            end: el.scrollLeft + el.clientWidth > el.scrollWidth - 2,
        });
        update();
        el.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            el.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    const step = (direction) => {
        const el = track.current;
        const [first, second] = el.children;
        const distance = second ? second.offsetLeft - first.offsetLeft : el.clientWidth;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollBy({ left: direction * distance, behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    return (
        <div className={clsx('col col--12', styles.appCarousel)}>
            <div className={styles.appCarouselViewport}>
                <div ref={track} id="app-carousel" className={styles.appCarouselTrack} role="region" aria-label={label} tabIndex={0}>
                    {order.map((props) => (
                        <div key={props.title} className={styles.appCarouselSlide}>
                            <AppCard {...props} />
                        </div>
                    ))}
                </div>
                {/* A soft shadow on each side that has more cards. */}
                <span className={clsx(styles.appCarouselEdge, styles.appCarouselEdgeStart, !edges.start && styles.appCarouselEdgeShown)} aria-hidden="true" />
                <span className={clsx(styles.appCarouselEdge, styles.appCarouselEdgeEnd, !edges.end && styles.appCarouselEdgeShown)} aria-hidden="true" />
            </div>
            {!(edges.start && edges.end) && (
                <div className={styles.appCarouselControls}>
                    <button type="button" className={styles.appCarouselButton} onClick={() => step(-1)} disabled={edges.start} aria-label="Previous app" aria-controls="app-carousel">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                    </button>
                    <button type="button" className={styles.appCarouselButton} onClick={() => step(1)} disabled={edges.end} aria-label="Next app" aria-controls="app-carousel">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                    </button>
                </div>
            )}
        </div>
    );
}
