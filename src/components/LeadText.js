import styles from './styles.module.css';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import { ReadingTime } from './ArticleExtras';

/**
 * The lead: the line under a page's title.
 *
 * <LeadText /> shows the page's frontmatter description, so the text is
 * written once and the lead, the page's meta description and its row in
 * What's new say the same. <LeadText content="..." /> shows that text
 * instead, for a page whose lead and description differ on purpose.
 *
 * On an article it ends with the reading time, on screens too narrow for the
 * column that shows it otherwise (ArticleExtras.jsx). It reads the doc it is
 * in, so it works only inside a doc, under /docs/ or /sites/.
 *
 * @param {string} [content] - The lead, if it is not the description.
 * @return {JSX.Element} The lead paragraph.
 */
const LeadText = ({ content }) => {
    const { metadata } = useDoc();
    return (
        <>
            <p id={styles.leadText}>{content ?? metadata.description}<ReadingTime /></p>
        </>
    );
};

export { LeadText }