/**
 * Word count and reading time of one doc, from its MDX source.
 *
 * Counted: the prose a reader reads and the code they read with it. Left out:
 * frontmatter, imports and exports, comments, component tags with their
 * props, link addresses and images. Code counts word for word. It reads slower
 * than prose, but readers skim the lines they know, and one rate for both is
 * a figure anybody can check.
 */

/** Words in a piece of text: runs of letters and digits, with ' and - inside. */
const words = (text) => (text.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []).length;

function countWords(source) {
    const body = source.replace(/^---\n[\s\S]*?\n---\n/, '');
    let count = 0;
    // Odd parts are fenced code blocks, even parts the prose between them.
    body.split(/^```[^\n]*\n([\s\S]*?)^```[ \t]*$/m).forEach((part, index) => {
        if (index % 2) {
            count += part.split(/\s+/).filter(Boolean).length;
            return;
        }
        const prose = part
            .replace(/^(import|export)\s.*$/gm, ' ')
            .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
            .replace(/<!--[\s\S]*?-->/g, ' ')
            // Component and HTML tags, props included. A "<" before a digit or a space is prose.
            .replace(/<\/?[A-Za-z][^>]*>/g, ' ')
            .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
            .replace(/\]\([^)]*\)/g, ' ')
            // :product[Data 360]{bare} reads as "Data 360".
            .replace(/:product\[([^\]]*)\](\{[^}]*\})?/g, '$1');
        count += words(prose);
    });
    return count;
}

/** The public page path: docs permalinks carry no trailing slash. */
const pagePath = (permalink) => `${permalink.replace(/\/+$/, '')}/`;

/**
 * Minutes to read a doc, whole and at least one. 0 means the page shows no
 * time: its frontmatter says `reading_time: false`, or it sits under one of
 * the `hideUnder` paths.
 */
function readingMinutes(doc, wordCount, { wordsPerMinute = 220, hideUnder = [] } = {}) {
    const page = pagePath(doc.permalink);
    if (doc.frontMatter.reading_time === false || hideUnder.some((prefix) => page.startsWith(prefix))) return 0;
    return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

module.exports = { countWords, readingMinutes, pagePath };
