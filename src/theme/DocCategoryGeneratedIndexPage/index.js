/**
 * Wraps the generated category pages to give MCE, MC Next and Data 360
 * categories a page <title> with the name searchers type, SFMC or Data Cloud
 * (src/data/sfmcTitle.js). The second
 * PageMetadata renders after the original page, so its <title> and og:title
 * win. The H1 keeps the category title.
 */
import React from 'react';
import DocCategoryGeneratedIndexPage from '@theme-original/DocCategoryGeneratedIndexPage';
import { PageMetadata } from '@docusaurus/theme-common';
import sfmcTitle from '@site/src/data/sfmcTitle';

export default function DocCategoryGeneratedIndexPageWrapper(props) {
  const { title, permalink } = props.categoryGeneratedIndex;
  const searchTitle = sfmcTitle(title, permalink);
  return (
    <>
      <DocCategoryGeneratedIndexPage {...props} />
      {searchTitle !== title && <PageMetadata title={searchTitle} />}
    </>
  );
}
