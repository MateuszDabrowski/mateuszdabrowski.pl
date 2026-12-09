/**
 * Wraps the doc metadata to give MCE, MC Next and Data 360 docs a page <title>
 * with the name searchers type, SFMC or Data Cloud (src/data/sfmcTitle.js). The second PageMetadata renders after
 * the original, so its <title> and og:title win. Description, keywords and
 * image stay with the original.
 */
import React from 'react';
import Metadata from '@theme-original/DocItem/Metadata';
import { PageMetadata } from '@docusaurus/theme-common';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import sfmcTitle from '@site/src/data/sfmcTitle';

export default function MetadataWrapper(props) {
  const { metadata } = useDoc();
  const title = sfmcTitle(metadata.title, metadata.permalink);
  return (
    <>
      <Metadata {...props} />
      {title !== metadata.title && <PageMetadata title={title} />}
    </>
  );
}
