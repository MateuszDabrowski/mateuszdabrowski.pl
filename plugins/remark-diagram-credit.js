/**
 * Remark plugin that credits Diagramforce once, under an article that shows its diagrams.
 *
 * An article with a <Diagram> or a <DiagramWithMap> gets one closing line: the diagrams
 * are made with Diagramforce, with a link to the app's page on this site. The captions
 * themselves stay plain text (the link that used to sit on their leading "Diagram" read
 * as forced). An article without a diagram gets nothing.
 *
 * The line is a paragraph with the class `diagram-credit`, which custom.css sets like a
 * caption. App pages in src/pages use DiagramFigure directly and are not touched.
 */
const DIAGRAMS = new Set(['Diagram', 'DiagramWithMap']);
const APP_PAGE = '/diagramforce/';

function count(node) {
    const own = (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') && DIAGRAMS.has(node.name) ? 1 : 0;
    return (node.children || []).reduce((sum, child) => sum + count(child), own);
}

module.exports = function remarkDiagramCredit() {
    return (tree) => {
        const diagrams = count(tree);
        if (!diagrams) return;
        const lead = diagrams === 1 ? 'The diagram in this article is created with ' : 'All diagrams in this article are created with ';
        tree.children.push({
            type: 'paragraph',
            data: { hProperties: { className: ['diagram-credit'] } },
            children: [
                { type: 'text', value: lead },
                { type: 'link', url: APP_PAGE, children: [{ type: 'text', value: 'Diagramforce' }] },
                { type: 'text', value: ', my free Salesforce diagramming app.' },
            ],
        });
    };
};
