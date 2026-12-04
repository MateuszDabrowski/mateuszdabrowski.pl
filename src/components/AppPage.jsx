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
 * @param {React.ReactNode} children - Heading, text, bullets.
 * @return {JSX.Element} The row.
 */
export function FeatureRow({ src, alt, version, themed = false, reverse = false, diagram, width, height, caption, link, children }) {
    const hasMedia = Boolean(diagram || src);
    return (
        <section className={clsx(styles.feature, reverse && styles.featureReverse, !hasMedia && styles.featureTextOnly)}>
            <div className={styles.featureText}>{children}</div>
            {diagram && (
                <div className={clsx(styles.featureMedia, styles.featureDiagram)}>
                    <Diagram src={diagram} alt={alt} width={width} height={height} caption={caption} link={link} />
                </div>
            )}
            {!diagram && src && (
                <div className={styles.featureMedia}>
                    <Picture src={src} alt={alt} version={version} themed={themed} />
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
