/**
 * The site's author as schema.org names him. One @id for every page's
 * markup: the Person on the About page (src/components/AboutSummary.jsx),
 * WebSite and SoftwareApplication (src/components/StructuredData.jsx), and
 * TechArticle on docs, where plugins/structured-data takes the same values
 * from docusaurus.config.js.
 */
export const PERSON_NAME = 'Mateusz Dąbrowski';
export const PROFILE_URL = 'https://mateuszdabrowski.pl/sites/about-me/';
export const PERSON_ID = `${PROFILE_URL}#person`;
