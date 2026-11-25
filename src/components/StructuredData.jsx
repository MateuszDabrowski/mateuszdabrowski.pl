/**
 * StructuredData.jsx
 *
 * schema.org markup for the pages that are not docs: WebSite on the homepage
 * and SoftwareApplication on each app page. Docs get TechArticle from
 * plugins/structured-data, and the About page its Person from AboutSummary.jsx.
 * All of them name the author by the same @id, so a crawler joins them into
 * one graph.
 */
/* eslint-disable import/no-unresolved */
import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { apps } from '@site/src/data/apps';
import { PERSON_ID, PERSON_NAME, PROFILE_URL } from '@site/src/data/person';

const AUTHOR = { '@type': 'Person', '@id': PERSON_ID, name: PERSON_NAME, url: PROFILE_URL };

/** "<" escaped so no string in the data can close the script tag. */
function JsonLd({ data }) {
  return (
    <Head>
      <script type="application/ld+json">{JSON.stringify(data).replace(/</g, '\\u003c')}</script>
    </Head>
  );
}

/**
 * The site itself, with its search page as the action. The search address is
 * the one static/opensearch.xml gives.
 */
export function SiteJsonLd({ description }) {
  const { siteConfig } = useDocusaurusContext();
  const siteUrl = siteConfig.url.replace(/\/+$/, '');
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: siteConfig.title,
        description,
        inLanguage: 'en',
        author: AUTHOR,
        publisher: AUTHOR,
        potentialAction: {
          '@type': 'SearchAction',
          target: { '@type': 'EntryPoint', urlTemplate: `${siteUrl}/search?q={search_term_string}` },
          'query-input': 'required name=search_term_string',
        },
      }}
    />
  );
}

/**
 * One app from src/data/apps.js, found by its title, so the markup says what
 * the page's own cards say. Store apps list their platforms as the operating
 * system and the App Store as the place to install. An app with the FREE badge
 * gets a price of 0, and a store app its price from the data: the United
 * States App Store's, in USD, as an Offer holds one price in one currency.
 * extra adds or replaces fields where an app is not a store app (SQL Studio
 * runs in a browser, inside Marketing Cloud Engagement).
 */
export function AppJsonLd({ title, type = 'SoftwareApplication', extra = {} }) {
  const { siteConfig } = useDocusaurusContext();
  const siteUrl = siteConfig.url.replace(/\/+$/, '');
  const app = apps.find((item) => item.title === title);
  if (!app) throw new Error(`AppJsonLd: no app titled "${title}" in src/data/apps.js`);

  const absolute = (path) => (/^https?:/.test(path) ? path : `${siteUrl}/${path.replace(/^\//, '')}`);
  const url = absolute(app.url);
  const free = app.badge === 'FREE';
  const price = free ? '0' : app.price;
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': type,
        '@id': `${url}#app`,
        name: app.title,
        description: app.pitch,
        url,
        mainEntityOfPage: url,
        image: absolute(app.imageUrl),
        applicationCategory: app.category,
        operatingSystem: app.appStoreUrl ? app.platforms.join(', ') : undefined,
        installUrl: app.appStoreUrl,
        sameAs: app.githubUrl ? [app.githubUrl] : undefined,
        featureList: app.features,
        isAccessibleForFree: free || undefined,
        offers: price ? { '@type': 'Offer', price, priceCurrency: 'USD', url: app.appStoreUrl } : undefined,
        author: AUTHOR,
        ...extra,
      }}
    />
  );
}
