/**
 * Diagram.jsx
 *
 * A Diagramforce diagram as a light and a dark WebP that follow the site theme,
 * as a figure with its caption. The image sits centred on a panel in the
 * diagram's own canvas colour that fills the column, so a narrow diagram takes
 * the same width as a wide one and the caption row always ends at the same
 * edge. The caption row ends with an "Open in Diagramforce" button, which opens
 * the diagram there as an editable copy in the reader's own browser, so they
 * can click a step for its details or adapt the flow. The button sits beside
 * the caption rather than over the image, so it never covers a step, and on a
 * narrow screen it drops under the caption. A diagram without a link in
 * src/data/diagramforceLinks.js shows the caption alone.
 *
 * Props:
 *   name      - image name in static/img/article/, without -light.webp or -dark.webp,
 *               and the key of its link in src/data/diagramforceLinks.js
 *   src       - in place of name, for a diagram outside static/img/article/: its path
 *               without -light.webp or -dark.webp, such as /img/apps/diagramforce/compare.
 *               Such a diagram names its link with the link prop.
 *   alt       - what the diagram shows
 *   width     - the diagram's width in px, as drawn at 1x
 *   height    - the diagram's height in px, as drawn at 1x
 *   caption   - the caption under the diagram, such as "Diagram: ...". Its leading "Diagram"
 *               links to the Diagramforce page on this site, except on that page itself.
 *   aside     - something to show on the panel, right of the diagram, such as a map
 *               of the whole flow (see DiagramWithMap.jsx)
 *   link      - the diagram's link, in place of the one in diagramforceLinks.js.
 *               A draft article names its link here: the link holds the whole
 *               diagram, and the shared file is public while the draft is not.
 *   linkDark  - a second link, for a diagram whose dark picture is drawn in other
 *               colours than its light one: the button then opens the version the
 *               reader is looking at. Without it both themes open link.
 */
import React from 'react';
import ThemedImage from '@theme/ThemedImage';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { useLocation } from '@docusaurus/router';
import { useColorMode } from '@docusaurus/theme-common';
import diagramforceLinks from '../data/diagramforceLinks';
import styles from './Diagram.module.css';

export const themed = (base) => ({ light: `${base}-light.webp`, dark: `${base}-dark.webp` });

// Both theme pictures are in the server HTML, and the build preloads every picture that is not
// lazy. Without this a page fetched all its diagrams in both themes before its first picture
// (463 KB on the Diagramforce page, 665 KB on Credit Consumption Alerts, measured 29 November
// 2026). Lazy, a browser skips the hidden theme and fetches a diagram as the reader nears it.
export const LAZY = { loading: 'lazy', decoding: 'async' };

// Every Diagram is drawn in Diagramforce, so the caption's leading "Diagram" points readers, and
// search engines, at the app's page. The "Open in Diagramforce" button keeps opening the diagram.
const APP_PAGE = '/diagramforce/';
const PREFIX = 'Diagram:';

function Caption({ text }) {
  const { pathname } = useLocation();
  const onAppPage = pathname.replace(/\/*$/, '/') === APP_PAGE;
  if (onAppPage || typeof text !== 'string' || !text.startsWith(PREFIX)) return text;
  return (
    <>
      <Link to={APP_PAGE}>Diagram</Link>:{text.slice(PREFIX.length)}
    </>
  );
}

export default function Diagram({ name, src, alt, width, height, caption, aside, link: ownLink, linkDark }) {
  const base = useBaseUrl(src ?? `/img/article/${name}`);
  const { colorMode } = useColorMode();
  // The server and the first render in the browser do not know the theme, so they carry
  // the light link, as ThemedImage carries both pictures until then.
  const isBrowser = useIsBrowser();
  const darkLink = isBrowser && colorMode === 'dark' ? linkDark : undefined;
  const link = darkLink ?? ownLink ?? diagramforceLinks[name];
  return (
    <figure className={styles.figure}>
      <div className={styles.canvas}>
        <div className={styles.image}>
          <ThemedImage alt={alt} width={width} height={height} sources={themed(base)} {...LAZY} />
        </div>
        {aside}
      </div>
      {(caption || link) && (
        <figcaption className={styles.footer}>
          {caption && (
            <span className={styles.caption}>
              <Caption text={caption} />
            </span>
          )}
          {link && (
            <a
              className={styles.open}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open this diagram in Diagramforce as an editable copy, in a new tab"
            >
              Open in Diagramforce
            </a>
          )}
        </figcaption>
      )}
    </figure>
  );
}
