/**
 * Wraps the table of contents on the right of a doc to put the reading time
 * and its progress bar above it (src/components/ArticleExtras.jsx).
 *
 * The theme makes the contents list itself sticky. Here the column is sticky,
 * so the time stays in view with the list, and the list scrolls inside it
 * when it is taller than the window.
 */
import React from 'react';
import Desktop from '@theme-original/DocItem/TOC/Desktop';
import { ReadingProgress } from '@site/src/components/ArticleExtras';
import styles from './styles.module.css';

export default function DesktopWrapper(props) {
  return (
    <div className={styles.column}>
      <ReadingProgress />
      <Desktop {...props} />
    </div>
  );
}
