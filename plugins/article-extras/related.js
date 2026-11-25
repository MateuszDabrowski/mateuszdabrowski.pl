/**
 * Picks the related articles of every doc, with no backend and no tracking:
 * the ranking uses only what the docs say about themselves.
 *
 * Two docs are related by what they share, and a rare thing counts for more
 * than a common one. Of 65 docs, 50 carry the tag "Marketing Cloud Engagement"
 * and two carry "Data 360", so sharing the second says far more. Every weight
 * below is ln(docs / docs that have the thing), capped at `maxWeight` so one
 * rare tag cannot outvote everything else.
 * 1. Tags they share.
 * 2. Links between them, in either direction. A link from the article is the
 *    author saying the two belong together, and a doc few others link to
 *    counts for more than one that half the site links to.
 * 3. Words their titles share, at `titleWeight`. Tags alone tie: 25 docs
 *    carry exactly "Marketing Cloud Engagement" and "SQL". "SQL Date
 *    Functions" and "SQL String Functions" share a word the others lack.
 *    Product names are left out (`ignoreTitleWords`): a few titles spell the
 *    product out, and those words would relate them to each other alone.
 * 4. The folder, as a small bonus.
 * Ties go to the doc updated last.
 *
 * A doc's own `related` frontmatter comes first, in its order. The ranking
 * fills the places it leaves. A candidate under `minScore` is left out, so a
 * doc with nothing close shows fewer links, or none, and no filler.
 *
 * A draft is never picked, by the ranking or by a `related` list, and it is
 * left out of the counts behind the weights. So the dev server, which loads
 * drafts, shows a published article the same links the live site will. A
 * draft still gets its own links, to preview them.
 */

const PRODUCT_WORDS = ['salesforce', 'marketing', 'cloud', 'engagement', 'next', 'personalization', 'data', '360', 'mce', 'mcn', 'mcp', 'sfmc'];

/** ln(total / how many lists carry the key), capped, for every key. */
function rarity(lists, maxWeight) {
    const seen = new Map();
    lists.forEach((list) => new Set(list).forEach((key) => seen.set(key, (seen.get(key) ?? 0) + 1)));
    const weights = new Map();
    seen.forEach((count, key) => weights.set(key, Math.min(maxWeight, Math.log(lists.length / count))));
    return weights;
}

/**
 * @param {Array} docs - One entry per doc: { title, tags: [string], links:
 *   [rows of the docs it links to], folder, updated, draft, manual: [rows] | false }.
 * @param {object} options - limit, minScore, maxWeight, titleWeight,
 *   folderBonus, ignoreTitleWords.
 * @return {Array} For each doc, the rows of its related docs, best first.
 */
function pickRelated(docs, {
    limit = 3,
    minScore = 1.5,
    maxWeight = 2,
    titleWeight = 0.5,
    folderBonus = 0.5,
    ignoreTitleWords = PRODUCT_WORDS,
} = {}) {
    const published = docs.map((doc) => !doc.draft);
    const pool = docs.map((doc, row) => row).filter((row) => published[row]);
    // Title words of three letters or more, lowercase, each once.
    const titles = docs.map((doc) => [...new Set(doc.title.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? [])]
        .filter((word) => !ignoreTitleWords.includes(word)));
    const links = docs.map((doc, row) => [...new Set(doc.links ?? [])].filter((target) => target !== row && published[target]));
    const tagWeight = rarity(pool.map((row) => docs[row].tags), maxWeight);
    const wordWeight = rarity(pool.map((row) => titles[row]), maxWeight);
    const linkWeight = rarity(pool.map((row) => links[row]), maxWeight);
    // A key only a draft has is in no count: it weighs the most a key can.
    const weigh = (weights, key) => weights.get(key) ?? maxWeight;
    const shared = (a, b, weights) => a.filter((key) => b.includes(key)).reduce((sum, key) => sum + weigh(weights, key), 0);
    const linked = (from, to) => (links[from].includes(to) ? weigh(linkWeight, to) : 0);

    return docs.map((doc, row) => {
        if (doc.manual === false) return [];
        const picked = (doc.manual ?? []).filter((target) => target !== row && published[target]);
        const ranked = pool
            .map((otherRow) => ({
                row: otherRow,
                updated: docs[otherRow].updated ?? 0,
                score: shared(doc.tags, docs[otherRow].tags, tagWeight)
                    + linked(row, otherRow) + linked(otherRow, row)
                    + titleWeight * shared(titles[row], titles[otherRow], wordWeight)
                    + (doc.folder === docs[otherRow].folder ? folderBonus : 0),
            }))
            .filter((item) => item.row !== row && !picked.includes(item.row) && item.score >= minScore)
            .sort((a, b) => b.score - a.score || b.updated - a.updated || a.row - b.row);
        return [...picked, ...ranked.map((item) => item.row)].slice(0, limit);
    });
}

module.exports = { pickRelated };
