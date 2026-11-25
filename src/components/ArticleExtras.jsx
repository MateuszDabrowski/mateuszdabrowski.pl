/**
 * ArticleExtras.jsx
 *
 * What plugins/article-extras worked out for the doc on screen.
 *
 * Reading time, in one of two places, by window width:
 * - ReadingProgress, above the table of contents on the right, from 997px up
 *   (src/theme/DocItem/TOC/Desktop). It stays in view with the contents, counts
 *   down the minutes left, fills a bar as the article is read and ends on
 *   "Finished".
 * - ReadingTime, at the end of the lead text (src/components/LeadText.js),
 *   below 997px, where there is no column on the right.
 * RelatedArticles, after the article (src/theme/DocItem/Footer).
 *
 * A page the plugin does not list (the docs landing page, the idea lists,
 * everything under /sites/) gets none of them. All three read the doc from
 * its page, so they work only inside a doc.
 *
 * The related articles use the boxes of the Previous and Next links under
 * them, so everything that leads on from an article looks the same. A box
 * holds the title alone. The reading time was not what a reader chooses by,
 * and the description had to be cut to fit, which looked unfinished.
 */
import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { usePluginData } from '@docusaurus/useGlobalData';
import { useDoc, useDocsVersion } from '@docusaurus/plugin-content-docs/client';
import styles from './ArticleExtras.module.css';

/** The current doc's row of the plugin's data and the rows of its related docs. */
function useArticleExtras() {
  const { metadata } = useDoc();
  const { docs = [] } = usePluginData('article-extras') ?? {};
  // Metadata permalinks carry no trailing slash; the plugin's paths do.
  const here = docs.find((doc) => doc.p === `${metadata.permalink.replace(/\/+$/, '')}/`);
  return { page: metadata.permalink, minutes: here?.m ?? 0, related: (here?.r ?? []).map((row) => docs[row]) };
}

const minutesLabel = (minutes) => `${minutes} min read`;

/** Inline, for the end of the lead text. */
export function ReadingTime() {
  const { minutes } = useArticleExtras();
  if (!minutes) return null;
  return <span className={styles.readingTime}>{minutesLabel(minutes)}</span>;
}

/**
 * How far the article is read: 0 while its top is still under the navbar, 1
 * once its end has passed the middle of the window. The article is the title
 * and the text. What follows it (related articles, the newsletter prompt, the
 * footer) is not part of the read, but it is what lets the end scroll up to
 * the middle. Ending at the bottom of the window called the article read
 * while its last screen was still to be read.
 */
function readShare(article) {
  const box = article.getBoundingClientRect();
  const navbar = document.querySelector('.navbar')?.offsetHeight ?? 0;
  const distance = box.height - (window.innerHeight - navbar) / 2;
  if (distance <= 0) return 0; // Shorter than half a window: nothing to track.
  return Math.min(1, Math.max(0, (navbar - box.top) / distance));
}

export function ReadingProgress() {
  const { page, minutes } = useArticleExtras();
  const bar = useRef(null);
  // null at the top, where the label gives the whole time. Then the minutes
  // left, and 0 once the article is read. It never goes back to the whole
  // time at the end: that read as the timer starting over.
  const [left, setLeft] = useState(null);

  useEffect(() => {
    const article = document.querySelector('.theme-doc-markdown');
    if (!minutes || !article) return undefined;
    let frame = 0;
    // The bar moves through its style, so a scroll costs no React render.
    // The label renders only when its number changes.
    const update = () => {
      frame = 0;
      const share = readShare(article);
      if (bar.current) bar.current.style.transform = `scaleX(${share})`;
      if (share >= 1) setLeft(0);
      else setLeft(share > 0.02 ? Math.ceil(minutes * (1 - share)) : null);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // Images and diagrams that load late make the article taller.
    const resized = new ResizeObserver(schedule);
    resized.observe(article);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      resized.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [page, minutes]);

  if (!minutes) return null;
  return (
    <div className={styles.progress}>
      <p className={styles.progressLabel}>
        {left === null && minutesLabel(minutes)}
        {left > 0 && `${left} min left`}
        {left === 0 && 'Finished'}
      </p>
      <div className={styles.track} aria-hidden="true">
        <div ref={bar} className={styles.bar} />
      </div>
    </div>
  );
}

export function RelatedArticles() {
  const { related } = useArticleExtras();
  // The title of every doc, by id: the docs plugin sends them with each doc page.
  const { docs: about } = useDocsVersion();
  const listed = related.map((doc) => ({ ...about[doc.i], path: doc.p })).filter((doc) => doc.title);
  if (!listed.length) return null;
  return (
    <nav className={styles.related} aria-labelledby="related-articles-title">
      <p id="related-articles-title" className={styles.title}>Related articles</p>
      <div className={styles.grid}>
        {listed.map((doc) => (
          <Link key={doc.path} className={clsx('pagination-nav__link', styles.link)} to={doc.path}>
            <span className="pagination-nav__label">{doc.title}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
