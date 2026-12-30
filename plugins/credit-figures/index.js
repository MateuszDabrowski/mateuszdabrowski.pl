/**
 * Credit figures that show what they cost.
 *
 * Write a marker around a Flex Credit figure in any doc:
 * :credits[8,300]{type=segmentation}. The figure stays as typed. At build time
 * it gets a dotted underline, and hover, keyboard focus or a tap opens a card
 * with the same figure in USD at the list price and at each volume tier of its
 * usage type, each with the monthly credits up to which it applies, plus the
 * flat sandbox rate.
 *
 * The price of a credit, the tiers and the usage types come from
 * src/data/creditRates.json, so a new price or a new tier share is one edit
 * there for every article. The typed figure is not computed: when a usage
 * type's Base multiplier changes, the figures in the text need a hand edit.
 *
 * type is a key of usageTypes in that file (segmentation, prep, streaming,
 * unification, activation, queries, real-time and so on). Leave it out for a
 * figure that sums several usage types (:credits[589,000]): it then shows USD
 * only, as the tiers count per usage type.
 *
 * The label is the figure alone, as the text prints it: "8,300", "17,500",
 * "1.2 million", "2.4". The word "credits" stays outside the marker. A label
 * the plugin can't read as a number is printed as written, with a warning.
 *
 * Do not mark Data Services credits: their price is set by contract, so there
 * is no list price to convert with. Do not mark figures in headings: a marker
 * there becomes plain text.
 *
 * The card is built from empty spans that print a data-t attribute (custom.css),
 * as the product names' tooltip prints data-history. So it has rows and columns,
 * yet none of its words are in the page's text: search, the markdown copies,
 * reader modes and copy and paste see the figure alone. It needs no script.
 *
 * Only the first marker of each usage type is in the keyboard tab order, as
 * with product names: later ones take focus on tap or click, so a page with a
 * hundred figures does not add a hundred tab stops.
 *
 * Runs before Docusaurus's own remark plugins, next to plugins/product-names.
 * llms-txt reuses transformCreditFigures for the markdown copies, where a
 * marker becomes the plain figure.
 */
const logger = require('@docusaurus/logger').default;
const { flex } = require('../../src/data/creditRates.json');

const MARKER = 'credits';

/** "8,300" -> 8300, "1.2 million" -> 1200000. Undefined when it is not a number. */
function parseFigure(label) {
    const match = /^([\d,]+(?:\.\d+)?)(?:\s+(thousand|million|billion))?$/.exec(label.trim());
    if (!match) return undefined;
    const scale = { thousand: 1e3, million: 1e6, billion: 1e9 }[match[2]] || 1;
    const value = Number(match[1].replace(/,/g, '')) * scale;
    return Number.isFinite(value) ? value : undefined;
}

const number = (value, digits) => value.toLocaleString('en-GB', { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** Whole credits, or one decimal for a small figure that is not whole (2.4). */
const credits = (value) => (value < 100 && Math.abs(value - Math.round(value)) > 1e-9 ? number(value, 1) : number(Math.round(value), 0));

/** USD 2,945 from a thousand up, USD 41.50 below it, USD 0.015 below one dollar. */
function usd(value) {
    if (value >= 1000) return `USD ${number(Math.round(value), 0)}`;
    if (value >= 1) return `USD ${number(value, 2)}`;
    return `USD ${number(value, 3).replace(/(\.\d\d)0$/, '$1')}`;
}

/**
 * What the card says about a figure: its total, its price, and for a figure with a usage
 * type one row per volume tier and one for a sandbox. Each column keeps one number of decimals.
 */
function costOf(value, type) {
    const cost = {
        total: `${credits(value)} ${flex.name}`,
        price: `${usd(value * flex.usdPerCredit)} at list price`,
        note: type ? `${type.name}, by volume tier` : 'Before any volume discount',
        rows: [],
        foot: `Rate card of ${flex.rateCard}`,
    };
    if (!type) return cost;
    // Where each tier ends, in the usage type's credits of one calendar month: "first 300K",
    // "up to 1.5M", and "above 12.5M" for the last one. The column's heading names the unit.
    const limit = (upTo) => (upTo >= 1e6 ? `${number(upTo / 1e6, upTo % 1e6 ? 1 : 0)}M` : `${number(upTo / 1e3, upTo % 1e3 ? 1 : 0)}K`);
    const tiers = [
        ...flex.tiers.map((tier, i) => ({
            ...tier,
            range: tier.upTo ? `${i === 0 ? 'first' : 'up to'} ${limit(tier.upTo)}` : `above ${limit(flex.tiers[i - 1].upTo)}`,
        })),
        { name: 'Sandbox', share: flex.sandboxShare, range: 'flat rate' },
    ];
    const amounts = tiers.map((tier) => value * tier.share);
    // A small figure that a share splits (3 credits at 80% is 2.4) gets one decimal on every line.
    const split = amounts.some((amount) => amount < 100 && Math.abs(amount - Math.round(amount)) > 1e-9);
    const dollars = amounts.map((amount) => amount * flex.usdPerCredit);
    // None from USD 1,000, three where cents can't hold the value.
    const cents = dollars.every((amount) => Math.abs(amount * 100 - Math.round(amount * 100)) < 1e-6);
    const digits = Math.max(...dollars) >= 1000 ? 0 : cents ? 2 : 3;
    cost.rows = tiers.map((tier, i) => [
        tier.name,
        tier.range,
        split ? number(amounts[i], 1) : number(Math.round(amounts[i]), 0),
        number(digits ? dollars[i] : Math.round(dollars[i]), digits),
    ]);
    return cost;
}

const labelOf = (node) => (node.children || []).map((child) => child.value ?? labelOf(child)).join('');

/** An empty span that prints its words from data-t, or a span around other spans. */
const span = (className, content) => ({
    type: 'mdxJsxTextElement',
    name: 'span',
    attributes: [
        { type: 'mdxJsxAttribute', name: 'className', value: className },
        ...(typeof content === 'string' ? [{ type: 'mdxJsxAttribute', name: 'data-t', value: content }] : []),
    ],
    children: typeof content === 'string' ? [] : content,
});

/** The tier table's headings. The second names the unit of the thresholds, the last the currency. */
const HEADINGS = ['Tier', 'Monthly credits', 'This figure', 'USD'];

function card(cost) {
    return span('credit-figure__pop', [span('credit-figure__card', [
        span('credit-figure__total', cost.total),
        span('credit-figure__price', cost.price),
        span('credit-figure__note', cost.note),
        ...(cost.rows.length ? [span('credit-figure__tiers', [HEADINGS, ...cost.rows].flatMap(([name, range, amount, price], i) => {
            const row = i === 0 ? ' credit-figure__cell--heading' : i === cost.rows.length ? ' credit-figure__cell--sandbox' : i === 1 ? ' credit-figure__cell--base' : '';
            return [
                span(`credit-figure__cell${row}`, name),
                span(`credit-figure__cell credit-figure__cell--range${row}`, range),
                span(`credit-figure__cell credit-figure__cell--number${row}`, amount),
                span(`credit-figure__cell credit-figure__cell--number${row}`, price),
            ];
        }))] : []),
        span('credit-figure__foot', cost.foot),
    ])]);
}

/**
 * Replaces :credits[...] markers in an mdast tree.
 *
 * @param {object} tree - mdast root.
 * @param {object} options - mode 'html' (dotted span and card for the site) or 'text'
 *   (the plain figure for the markdown copies), and onUnknown(label, type).
 */
function transformCreditFigures(tree, { mode = 'html', onUnknown = () => {} } = {}) {
    const tabbable = new Set();
    const render = (node, inHeading, inLink) => {
        const label = labelOf(node).trim();
        const typeKey = node.attributes?.type;
        const type = typeKey ? flex.usageTypes[typeKey] : undefined;
        const value = parseFigure(label);
        if (value === undefined || (typeKey && !type)) {
            onUnknown(label, typeKey);
            return [{ type: 'text', value: label }];
        }
        if (inHeading || mode === 'text') return [{ type: 'text', value: label }];
        const firstOfType = !tabbable.has(typeKey || '');
        tabbable.add(typeKey || '');
        // As with product names, the last word anchors the card, so "1.2 million" can wrap.
        const lastWord = label.lastIndexOf(' ') + 1;
        return [{
            type: 'mdxJsxTextElement',
            name: 'span',
            attributes: [
                { type: 'mdxJsxAttribute', name: 'className', value: 'credit-figure' },
                ...(inLink ? [] : [{ type: 'mdxJsxAttribute', name: 'tabIndex', value: firstOfType ? '0' : '-1' }]),
            ],
            children: [
                ...(lastWord ? [{ type: 'text', value: label.slice(0, lastWord) }] : []),
                span('credit-figure__end', [{ type: 'text', value: label.slice(lastWord) }, card(costOf(value, type))]),
            ],
        }];
    };
    const walk = (parent, inHeading, inLink) => {
        if (!parent.children) return;
        parent.children = parent.children.flatMap((child) => {
            if (child.type === 'textDirective' && child.name === MARKER) return render(child, inHeading, inLink);
            walk(child, inHeading || child.type === 'heading', inLink || child.type === 'link');
            return [child];
        });
    };
    walk(tree, false, false);
}

/** Remark plugin for the docs instances (beforeDefaultRemarkPlugins). */
function remarkCreditFigures() {
    return (tree, file) => transformCreditFigures(tree, {
        mode: 'html',
        onUnknown: (label, type) => logger.warn(type && !flex.usageTypes[type]
            ? `[credit-figures] Unknown usage type "${type}" in ${file.path}. Add it to src/data/creditRates.json or fix the marker.`
            : `[credit-figures] "${label}" is not a figure in ${file.path}. Write the number alone, as in :credits[8,300].`),
    });
}

module.exports = { remarkCreditFigures, transformCreditFigures, parseFigure, costOf };
