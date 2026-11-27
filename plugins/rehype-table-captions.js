/**
 * Rehype plugin that marks the caption under a table.
 *
 * In an article, a paragraph written wholly in italics right under a markdown
 * table is that table's caption: what the figures count, where they come from
 * and their date. Markdown has no caption syntax, so the plugin gives that
 * paragraph the class `table-caption`, and custom.css sets it like the caption
 * under a <Diagram>: smaller than body text and close to its table.
 *
 * Only a paragraph whose whole content is one <em> counts. A paragraph that
 * merely starts in italics, or holds a single italic word, stays body text.
 * CSS alone cannot tell these apart, as a selector does not see text nodes.
 */
const CAPTION_CLASS = 'table-caption';

const isBlankText = (node) => node.type === 'text' && node.value.trim() === '';

/** True for a <p> whose only content is one <em>. */
function isCaption(node) {
    if (!node || node.type !== 'element' || node.tagName !== 'p') return false;
    const content = (node.children || []).filter((child) => !isBlankText(child));
    return content.length === 1 && content[0].type === 'element' && content[0].tagName === 'em';
}

function walk(node) {
    const children = node.children || [];
    children.forEach((child, index) => {
        if (child.type === 'element' && child.tagName === 'table') {
            const next = children.slice(index + 1).find((sibling) => !isBlankText(sibling));
            if (isCaption(next)) {
                const className = [].concat(next.properties?.className || [], CAPTION_CLASS);
                next.properties = { ...next.properties, className };
            }
            return;
        }
        walk(child);
    });
}

module.exports = function rehypeTableCaptions() {
    return (tree) => walk(tree);
};
