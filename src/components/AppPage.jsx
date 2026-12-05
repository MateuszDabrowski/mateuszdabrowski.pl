/**
 * AppPage.jsx
 *
 * The app-page layout piloted on the Diagramforce page (src/pages/diagramforce.mdx)
 * and used by the SQL Studio page since 30 November 2026: a first screen with the
 * product picture beside the name and the button, and feature rows with their
 * picture beside a short text. The Apple app pages still use the older stacked
 * layout of src/pages/styles.module.css.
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
import React from 'react';
import clsx from 'clsx';
import ZoomImage from './ZoomImage';
import Diagram from './Diagram';
import styles from './AppPage.module.css';
import { typeIcons, VIEW_BOX } from '@site/src/data/diagramforceTypeIcons';

// The corner and the shadow of the site's cards.
const PICTURE = { width: '100%', height: 'auto', borderRadius: '8px', boxShadow: 'var(--md-card-shadow)' };

// A picture inside a card: the card already has the shadow, so the picture has none.
const CARD_PICTURE = { width: '100%', height: 'auto', borderRadius: '6px' };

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
 * @param {React.ReactNode} children - Icon, h1, tagline, lead, buttons.
 * @return {JSX.Element} The hero.
 */
export function AppHero({ src, alt, version, themed = false, children }) {
    return (
        <header className={styles.hero}>
            <div className={styles.heroText}>{children}</div>
            <div className={styles.heroMedia}>
                <Picture priority src={src} alt={alt} version={version} themed={themed} />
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
 *     articles (Diagram.jsx): its path without -light.webp or -dark.webp. The figure
 *     carries the caption and the "Open in Diagramforce" button.
 * @param {number} [width] - The diagram's width in px, as drawn at 1x.
 * @param {number} [height] - The diagram's height in px, as drawn at 1x.
 * @param {string} [caption] - The caption under the diagram.
 * @param {string} [link] - The link that opens the diagram in Diagramforce.
 * @param {number} [maxWidth] - The widest the picture may get, in px, centred in its column: for
 *     a phone or watch capture, which at the column's full width would be over a screen tall.
 * @param {string} [radius] - The picture's corner in place of the cards' 8px, for a capture
 *     that is a device's whole screen ('14% / 6.5%' for an iPhone, as the earlier app pages had it).
 * @param {string} [src2] - A second picture, set beside the first: two watch screens that tell
 *     one story (the Shelf page). maxWidth and radius then apply to each of the two.
 * @param {string} [alt2] - What the second picture shows.
 * @param {React.ReactNode} children - Heading, text, bullets.
 * @return {JSX.Element} The row.
 */
export function FeatureRow({ src, alt, version, themed = false, reverse = false, diagram, width, height, caption, link, maxWidth, radius, src2, alt2, children }) {
    const hasMedia = Boolean(diagram || src);
    const imgStyle = radius ? { ...PICTURE, borderRadius: radius } : PICTURE;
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

// Outline drawings of the devices, on a 24 x 24 grid. Plain shapes drawn for this site.
// Redrawn on 5 December 2026 at the author's word, as the first set had the iPhone and the iPad
// as two upright rectangles and the Mac's screen narrower than its base. Now each has a shape
// of its own: the iPhone upright and narrow, the iPad lying wide, and the Mac a laptop whose
// keyboard starts as wide as its screen and widens towards the viewer. The Duo is the first
// drawing, a screen with its fold: the author found it fine, and an angled version "looks like
// book". Leave it.
//
// Each drawing has a box of its own: x is where it starts on the grid and w how wide it is,
// both with the 1.5 stroke counted in. The icon is as wide as its drawing, so a constant gap
// in the stylesheet is a constant distance between the drawings. In one shared 24-unit box
// each, the narrow iPhone and watch stood further from their neighbours than the wide iPad
// and Mac did from each other.
const DEVICES = {
    // 10 x 19: inside the stroke that leaves 8.5 x 17.5, close to the screen's own 9:19.5.
    // At 9 x 20 the author found it too narrow for an iPhone.
    'iPhone': { x: 6.25, w: 11.5, shape: <><rect x="7" y="2.5" width="10" height="19" rx="2.75" /><path d="M10.75 5.5h2.5" /></> },
    'iPhone Duo': { x: 2.25, w: 19.5, shape: <><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M12 4v16" /></> },
    'iPad': { x: 1.25, w: 21.5, shape: <><rect x="2" y="4.5" width="20" height="15" rx="2.5" /><path d="M10 16.5h4" /></> },
    'Mac': { x: 1.25, w: 21.5, shape: <path d="M4 15.5V6a1.5 1.5 0 0 1 1.5-1.5h13A1.5 1.5 0 0 1 20 6v9.5M2 20h20l-2-4.5H4L2 20Z" /> },
    'Apple Watch': { x: 6.25, w: 11.5, shape: <><rect x="7" y="6.5" width="10" height="11" rx="3" /><path d="M9.2 6.5 9.8 3h4.4l.6 3.5M9.2 17.5 9.8 21h4.4l.6-3.5" /></> },
};

// The icons' height in rem. The 24 grid units of a drawing's height map to it.
const DEVICE_HEIGHT = 1.5;

/**
 * The devices an App Store app runs on, as a row of icons under the first screen's note, so the
 * note stays one short line about the price (the author, 5 December 2026: a sentence that
 * listed five devices and four systems was "extremely wordy for a line that should be about
 * no subscriptions"). The children are the same fact as a sentence: they are in the page for
 * screen readers, search engines and the Markdown copy, which read no drawing, and hidden from
 * the eye. Each icon names its device on hover.
 *
 * @param {string[]} devices - Keys of DEVICES, in the order shown.
 * @param {string} [note] - A short text after the icons, such as the oldest system the app takes.
 * @param {object} [style] - For a page off the app-page layout, whose first screen centres its
 *     text and sets its colour line by line (the Soar page): justifyContent, color, margin.
 * @param {React.ReactNode} children - The devices and systems as one sentence.
 * @return {JSX.Element} The row.
 */
export function DeviceIcons({ devices, note, style, children }) {
    return (
        <p className={styles.devices} style={style}>
            {devices.map((device) => {
                const drawing = DEVICES[device];
                if (!drawing) throw new Error(`DeviceIcons: no drawing for "${device}" in src/components/AppPage.jsx`);
                return (
                    <span key={device} className={styles.deviceIcon} title={device} aria-hidden="true">
                        <svg viewBox={`${drawing.x} 0 ${drawing.w} 24`} style={{ width: `${(drawing.w / 24) * DEVICE_HEIGHT}rem`, height: `${DEVICE_HEIGHT}rem` }}>{drawing.shape}</svg>
                    </span>
                );
            })}
            {note && <span className={styles.deviceNote} aria-hidden="true">{note}</span>}
            <span className={styles.srOnly}>{children}</span>
        </p>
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
