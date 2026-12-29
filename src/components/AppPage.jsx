/**
 * AppPage.jsx
 *
 * The app-page layout piloted on the Diagramforce page (src/pages/diagramforce.mdx)
 * and used by all six app pages since December 2026: a first screen with the product
 * picture beside the name and the button, feature rows with their picture beside a
 * short text, the app's recent releases and, for a store app, its folded privacy policy.
 *
 * Both components take their text as children, written in the page as plain
 * tags and markdown, and their picture as src and alt. plugins/llms-txt reads
 * the same two attributes, so the Markdown copy keeps text and picture.
 *
 * themed shows a second picture in the light theme: the file beside src whose
 * name ends in -light (hero.webp and hero-light.webp). Both are in the page and
 * CSS shows the one of the current theme. The hidden one is lazy, so a browser
 * does not fetch it. The exception is the first-screen picture: the server does
 * not know the theme, so both versions load at once for the largest-picture
 * timing, and every visitor fetches one small file extra (14 to 22 KB).
 *
 * A page sets wrapperClassName: app-page in its front matter, which lifts the
 * 800px reading width (src/css/custom.css), and hides the table of contents.
 */
/* eslint-disable import/no-unresolved */
import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Details from '@theme/Details';
import faq from '@site/src/pages/styles.module.css';
import ZoomImage from './ZoomImage';
import Diagram from './DiagramFigure';
import BaseDeviceIcons, { DeviceIcon, deviceRow } from './DeviceIcons';
import { ReleaseRows, releasesOf } from './WhatsNewFeed';
import styles from './AppPage.module.css';
import { typeIcons, VIEW_BOX } from '@site/src/data/diagramforceTypeIcons';

// The corner and the shadow of the site's cards.
const PICTURE = { width: '100%', height: 'auto', borderRadius: '8px', boxShadow: 'var(--md-card-shadow)' };

// A picture inside a card: the card already has the shadow, so the picture has none.
const CARD_PICTURE = { width: '100%', height: 'auto', borderRadius: '6px' };

// A picture on a transparent ground that brings its own outline: no corner and no shadow, as the
// shadow of a box drew a rectangle around the empty ground (the Soar page's two screens).
const BARE_PICTURE = { width: '100%', height: 'auto' };

/** hero.webp -> hero-light.webp */
const lightOf = (src) => src.replace(/(\.[a-z0-9]+)$/i, '-light$1');

/** One picture, or the dark and the light one with CSS choosing between them. */
function Picture({ src, alt, version, themed, priority, imgStyle = PICTURE }) {
    if (!themed) return <ZoomImage priority={priority} src={src} alt={alt} version={version} imgStyle={imgStyle} />;
    return (
        <>
            <div className={styles.onlyDark}>
                <ZoomImage priority={priority} src={src} alt={alt} version={version} imgStyle={imgStyle} />
            </div>
            <div className={styles.onlyLight}>
                <ZoomImage priority={priority} src={lightOf(src)} alt={alt} version={version} imgStyle={imgStyle} />
            </div>
        </>
    );
}

/**
 * The first screen: name, one-line description and buttons on the left, the
 * product picture on the right. Below 997px the picture moves under the text.
 *
 * @param {string} src - Path of the picture in static/.
 * @param {string} alt - What the picture shows.
 * @param {string} [version] - Appended to the picture's URL (see ZoomImage).
 * @param {boolean} [themed] - A -light file exists for the light theme.
 * @param {boolean} [bare] - No corner and no shadow, for a picture on a transparent ground.
 * @param {React.ReactNode} children - Icon, h1, tagline, lead, buttons.
 * @return {JSX.Element} The hero.
 */
export function AppHero({ src, alt, version, themed = false, bare = false, children }) {
    return (
        <header className={styles.hero}>
            <div className={styles.heroText}>{children}</div>
            <div className={styles.heroMedia}>
                <Picture priority src={src} alt={alt} version={version} themed={themed} imgStyle={bare ? BARE_PICTURE : PICTURE} />
            </div>
        </header>
    );
}

/**
 * One feature: a heading that names the feature, a short text and a few
 * bullets, with its picture beside it. A feature has one headline: a slogan
 * line above the heading said the same thing twice, and the author removed
 * all ten on 29 November 2026. reverse puts the picture
 * on the left, so a page of rows alternates. Without src it is text only.
 *
 * @param {string} [src] - Path of the picture in static/.
 * @param {string} [alt] - What the picture shows.
 * @param {string} [version] - Appended to the picture's URL (see ZoomImage).
 * @param {boolean} [themed] - A -light file exists for the light theme.
 * @param {boolean} [reverse] - Picture on the left.
 * @param {string} [diagram] - In place of src, a Diagramforce diagram shown as in the
 *     articles (DiagramFigure.jsx): its path without -light.webp or -dark.webp. The figure
 *     carries the caption and the "Open in Diagramforce" button.
 * @param {number} [width] - The diagram's width in px, as drawn at 1x.
 * @param {number} [height] - The diagram's height in px, as drawn at 1x.
 * @param {string} [caption] - The caption under the diagram.
 * @param {string} [link] - The link that opens the diagram in Diagramforce.
 * @param {number} [maxWidth] - The widest the picture may get, in px, centred in its column: for
 *     a phone or watch capture, which at the column's full width would be over a screen tall.
 * @param {string} [radius] - The picture's corner in place of the cards' 8px, for a capture
 *     that is a device's whole screen ('14% / 6.5%' for an iPhone, as the earlier app pages had it).
 * @param {boolean} [bare] - No corner and no shadow, for a picture on a transparent ground, as the hero's.
 * @param {string} [src2] - A second picture, set beside the first: two watch screens that tell
 *     one story (the Shelf page). maxWidth and radius then apply to each of the two.
 * @param {string} [alt2] - What the second picture shows.
 * @param {React.ReactNode} children - Heading, text, bullets.
 * @return {JSX.Element} The row.
 */
export function FeatureRow({ src, alt, version, themed = false, bare = false, reverse = false, diagram, width, height, caption, link, maxWidth, radius, src2, alt2, children }) {
    const hasMedia = Boolean(diagram || src);
    const imgStyle = bare ? BARE_PICTURE : radius ? { ...PICTURE, borderRadius: radius } : PICTURE;
    return (
        <section className={clsx(styles.feature, reverse && styles.featureReverse, !hasMedia && styles.featureTextOnly)}>
            <div className={styles.featureText}>{children}</div>
            {diagram && (
                <div className={clsx(styles.featureMedia, styles.featureDiagram)}>
                    <Diagram src={diagram} alt={alt} width={width} height={height} caption={caption} link={link} />
                </div>
            )}
            {!diagram && src && !src2 && (
                <div className={styles.featureMedia} style={maxWidth ? { width: '100%', maxWidth, marginInline: 'auto' } : undefined}>
                    <Picture src={src} alt={alt} version={version} themed={themed} imgStyle={imgStyle} />
                </div>
            )}
            {!diagram && src && src2 && (
                <div className={clsx(styles.featureMedia, styles.featurePair)}>
                    <div style={{ maxWidth }}><Picture src={src} alt={alt} version={version} themed={themed} imgStyle={imgStyle} /></div>
                    <div style={{ maxWidth }}><Picture src={src2} alt={alt2} version={version} themed={themed} imgStyle={imgStyle} /></div>
                </div>
            )}
        </section>
    );
}

/**
 * A picture at the top of a card (a box of a pair), for a feature that has a card and no row
 * of its own: the Notes and Favourites cards of the Slot page. Two cards side by side need
 * pictures of one size. plugins/llms-txt reads src and alt, as it does for a row.
 *
 * @param {string} src - Path of the picture in static/.
 * @param {string} alt - What the picture shows.
 * @param {string} [version] - Appended to the picture's URL (see ZoomImage).
 * @param {boolean} [themed] - A -light file exists for the light theme.
 * @return {JSX.Element} The picture.
 */
export function CardPicture({ src, alt, version, themed = false }) {
    return (
        <div className={styles.boxMedia}>
            <Picture src={src} alt={alt} version={version} themed={themed} imgStyle={CARD_PICTURE} />
        </div>
    );
}

/**
 * The devices an App Store app runs on, as a row of icons under the first screen's note, so the
 * note stays one short line about the price (the author, 5 December 2026: a sentence that
 * listed five devices and four systems was "extremely wordy for a line that should be about
 * no subscriptions"). The drawings and the hidden sentence are DeviceIcons.jsx's, shared with
 * the app cards since the same day. This adds the first screen's placing: the gap under the
 * note, the smaller faded text, and the centring below 997px.
 *
 * @param {object} props - As DeviceIcons.jsx takes them: devices, note, children.
 * @return {JSX.Element} The row.
 */
export function DeviceIcons({ className, ...props }) {
    return <BaseDeviceIcons className={clsx(styles.devices, className)} {...props} />;
}

/**
 * The app's newest release and its date, at the end of the first screen. The releases
 * themselves start nine to twelve screens further down, so without this line nothing a visitor
 * sees first says that the app is kept up (the author chose the place by the device icons,
 * 15 December 2026). It names the release in src/data/whatsNew.mjs, major and minor only, so a
 * patch does not change it, and the list it leads to has that release at its top. It is built as
 * the devices before it and shares their row where there is room, so the two have one icon size,
 * gap, text size and centre line.
 *
 * @param {string} app - The app's title in src/data/apps.js.
 * @return {JSX.Element} The line.
 */
export function LiveVersion({ app }) {
    const [latest] = releasesOf(app, 1);
    if (!latest) throw new Error(`LiveVersion: no release of "${app}" in src/data/whatsNew.mjs`);
    return (
        <p className={clsx(deviceRow.devices, styles.devices, styles.version)}>
            <DeviceIcon name="Version" />
            <span className={deviceRow.deviceNote}><Link to="#releases">{latest.label}</Link></span>
        </p>
    );
}

/**
 * An app's releases, for its page, so the page shows that the app is kept up. The page
 * writes the heading ("## Recent releases {#releases}") and this the list under it: each
 * release with its date, summary and notes, and without the app's intro, which the page
 * already is. The newest two show, and each press of the button under them shows five more
 * (the author, 14 December 2026). The releases come from src/data/whatsNew.mjs, the list behind
 * the homepage, the What's new page and the feeds, so a new release is written once.
 * plugins/llms-txt writes the same list into the page's Markdown copy.
 *
 * @param {string} app - The app's title in src/data/apps.js.
 * @param {number} [open] - How many releases show before the button, the newest first.
 * @return {JSX.Element} The list.
 */
export function RecentReleases({ app, open = 2 }) {
    const rows = releasesOf(app);
    if (!rows.length) throw new Error(`RecentReleases: no release of "${app}" in src/data/whatsNew.mjs`);
    return <ReleaseRows rows={rows} open={open} />;
}

/**
 * The body of an app's privacy policy, folded into a box like the FAQ's (the author, 15 December
 * 2026: it was 18 to 31% of the page, and few visitors come for it). The page keeps the policy's
 * heading, date and first paragraph above the box, as that paragraph is the policy in short.
 *
 * A link to the policy opens it: the App Store listings and Soar's Settings lead to
 * #privacy-policy, and so does "On this page". A link to a heading inside the policy opens it too
 * and scrolls to that heading. This holds on arrival, on a click on the page, and on a second
 * click after the reader has folded the box again. The text is in the page's HTML either way, and
 * plugins/llms-txt keeps it in the Markdown copy, as it keeps a component's children.
 *
 * @param {string} [anchor] - The id of the policy's heading.
 * @param {React.ReactNode} children - The policy after its first paragraph.
 * @return {JSX.Element} The box.
 */
export function FoldedPolicy({ anchor = 'privacy-policy', children }) {
    const box = useRef(null);
    // The theme's Details takes open as its starting state only, so opening it means a new one.
    const [opened, setOpened] = useState(0);
    useEffect(() => {
        const leadsHere = () => {
            const id = decodeURIComponent(window.location.hash.slice(1));
            const target = id && document.getElementById(id);
            return target && (id === anchor || box.current?.contains(target));
        };
        const open = () => { if (leadsHere()) setOpened((count) => count + 1); };
        // The same link again changes no address, so the browser sends no hashchange for it.
        const again = (event) => {
            const link = event.target.closest?.('a[href*="#"]');
            if (link && link.href === window.location.href) open();
        };
        open();
        window.addEventListener('hashchange', open);
        document.addEventListener('click', again);
        return () => {
            window.removeEventListener('hashchange', open);
            document.removeEventListener('click', again);
        };
    }, [anchor]);
    useEffect(() => {
        if (opened) document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView();
    }, [opened]);
    return (
        <div ref={box}>
            <Details key={opened} open={opened > 0} className={faq.faqDetails} summary={<summary>Read the full privacy policy</summary>}>
                {children}
            </Details>
        </div>
    );
}

/**
 * The icon of one Diagramforce diagram type, as the app's New Diagram dialog
 * draws it. The markup is the app's own, kept in src/data/diagramforceTypeIcons.js.
 *
 * @param {string} type - architecture, datamodel, datamapping, flow, process, sequence, gantt or org.
 * @return {JSX.Element} The icon, hidden from screen readers: the tile's name says it.
 */
export function TypeIcon({ type }) {
    const inner = typeIcons[type];
    if (!inner) throw new Error(`TypeIcon: no icon for "${type}" in src/data/diagramforceTypeIcons.js`);
    // eslint-disable-next-line react/no-danger
    return <svg className={styles.typeIcon} viewBox={VIEW_BOX} aria-hidden="true" dangerouslySetInnerHTML={{ __html: inner }} />;
}

export { styles as appPage };
