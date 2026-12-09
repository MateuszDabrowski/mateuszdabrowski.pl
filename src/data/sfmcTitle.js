/**
 * The page <title> for the Marketing Cloud Engagement, Marketing Cloud Next
 * and Data 360 docs. Every page in those sections leads with the name
 * searchers type, and ends with the product it belongs to:
 *
 *   MCE System Data Views   >  SFMC System Data Views (MCE)
 *   MC Next Business Units  >  Marketing Cloud Next Business Units
 *   Data 360 Licensing      >  Data Cloud Licensing (Data 360)
 *
 * A title that already holds the lead name stays as it is.
 *
 * Only the <title> and og:title change (src/theme/DocItem/Metadata and
 * src/theme/DocCategoryGeneratedIndexPage). The H1, sidebar label,
 * breadcrumbs, JSON-LD headline and the Markdown copies keep the frontmatter
 * title.
 *
 * Why: in the 12-month search export of 2026-11-27, "sfmc" is in 98 of the
 * top 1,000 queries (4,197 clicks) and "mce" in 8 (20 clicks). For MC Next,
 * "marketing cloud next" brought 736 impressions from 6 Sep to 4 Dec 2026 and
 * SFMC with Next, Growth or Advanced none. "data cloud" brought 79 and
 * "data 360" 36, and src/data/productNames.json marks Data Cloud as the
 * popular name.
 */

const SECTIONS = [
  {
    paths: ['/docs/salesforce/marketing-cloud-engagement/', '/docs/category/salesforce/marketing-cloud-engagement/'],
    lead: 'SFMC',
    short: 'MCE',
    prefixes: ['Salesforce Marketing Cloud Engagement', 'Marketing Cloud Engagement', 'MCE'],
  },
  {
    // Nobody searches SFMC for MC Next: "marketing cloud next" is the phrase people type.
    // The lead is the full product name, so these titles need no brackets.
    paths: ['/docs/salesforce/marketing-cloud/', '/docs/category/salesforce/marketing-cloud/'],
    lead: 'Marketing Cloud Next',
    short: null,
    prefixes: ['Salesforce Marketing Cloud Next', 'Marketing Cloud Next', 'MC Next'],
  },
  {
    paths: ['/docs/salesforce/data-360/', '/docs/category/salesforce/data-360/'],
    lead: 'Data Cloud',
    short: 'Data 360',
    prefixes: ['Salesforce Data 360', 'Data 360'],
  },
];

// Titles that read badly with the lead name put in front, or cover more than their section.
const OWN_TITLES = {
  'Solve with Cloud Page Apps': 'Solve with SFMC Cloud Page Apps (MCE)',
  'Zen of Marketing Cloud': 'Zen of Marketing Cloud (SFMC)',
  'AMPScript Style Guide': 'SFMC AMPScript Style Guide (MCE and MC Next)',
  'AMPScript Basics': 'SFMC AMPScript Basics (MCE and MC Next)',
};

// Pages outside the three sections with a search title of their own, by permalink.
const PAGE_TITLES = {
  '/sites/faq/salesforce/what-is-the-difference-between-sf-marketing-clouds/': 'What is SFMC? Salesforce Marketing Clouds Explained',
};

const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export default function sfmcTitle(title, permalink) {
  if (!title || !permalink) return title;
  // Permalinks may come without the trailing slash.
  const path = permalink.endsWith('/') ? permalink : `${permalink}/`;
  if (PAGE_TITLES[path]) return PAGE_TITLES[path];
  const section = SECTIONS.find((candidate) => candidate.paths.some((prefix) => path.startsWith(prefix)));
  if (!section) return title;
  if (OWN_TITLES[title]) return OWN_TITLES[title];
  const { lead, short } = section;
  if (new RegExp(`\\b${escape(lead)}\\b`).test(title)) return title;

  // "MCE SQL Basics", "Data 360 Licensing", "Salesforce Marketing Cloud Engagement SQL".
  // The section's own category page, titled with the product name alone, becomes "SFMC Docs (MCE)",
  // so the brackets name the product on every page and never read as an expansion of the lead name.
  const tail = short ? ` (${short})` : '';
  const prefix = section.prefixes.find((candidate) => title === candidate || title.startsWith(`${candidate} `));
  if (prefix) {
    const rest = title.slice(prefix.length).trim() || 'Docs';
    return `${lead} ${rest}${tail}`;
  }

  // "Architecting Web Solutions in MCE"
  if (short) {
    const inside = new RegExp(`\\b${escape(short)}\\b`);
    if (inside.test(title)) return `${title.replace(inside, lead)}${tail}`;
  }

  // "SSJS Loops", "AMPScript Style Guide"
  return `${lead} ${title}${tail}`;
}
