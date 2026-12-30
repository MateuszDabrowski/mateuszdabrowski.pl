/**
 * Markdown copies of the docs for AI assistants and agents.
 *
 * After the build this plugin writes, next to the HTML:
 * - /llms.txt: an index of every page with its description, grouped by the
 *   sidebars (format: https://llmstxt.org).
 * - a .md copy of every doc page at the page path with ".md" in place of the
 *   trailing slash: /docs/.../sql-basics/ -> /docs/.../sql-basics.md
 * - the same copy of every MDX page under src/pages that has a title, which
 *   are the app pages: /slot/ -> /slot.md
 * - /llms-full.txt: all doc copies in one file, then the page copies.
 *
 * The copies come from the MDX source, not the HTML, because the source has
 * clean code blocks, which the HTML lacks. Each MDX component becomes
 * plain markdown: Tabs become one bold label per tab followed by its content,
 * Image becomes a markdown image, Button a link, SidebarDocList a list of
 * links read from the same sidebar, RecentReleases an app's last releases
 * read from src/data/whatsNew.mjs, admonitions a quote. Unknown
 * components keep their children and lose the wrapper.
 *
 * The app pages are written in HTML tags more than in markdown, so the plain
 * tags convert too: p, h2 to h6, ul, ol and li, table, and summary as a bold
 * line. A page's own h1 is left out, as its copy opens with its title, and a
 * list built in JavaScript ({items.map(...)}) has no text to copy.
 *
 * Pages built mostly from React components (options.htmlOnly) get no copy;
 * llms.txt links their HTML, which is server-rendered and complete.
 *
 * The markdown libraries are the ones Docusaurus itself parses MDX with, so
 * the plugin adds no dependency.
 */
const fs = require('fs/promises');
const path = require('path');
const {
    unwrapMdxCodeBlocks,
    escapeMarkdownHeadingIds,
    admonitionTitleToDirectiveLabel,
} = require('@docusaurus/utils');

const { transformProductNames } = require('../product-names');
const { transformCreditFigures } = require('../credit-figures');
const { loadAppReleases, ukDate } = require('../whats-new-feed/releases');

const PLUGIN_NAME = 'llms-txt';
const DOCS_PLUGIN = 'docusaurus-plugin-content-docs';
const PAGES_PLUGIN = 'docusaurus-plugin-content-pages';
const ADMONITIONS = ['note', 'tip', 'info', 'warning', 'danger', 'caution', 'important', 'secondary', 'success'];
// Components that render nothing useful as text.
const DROP = new Set(['Head', 'DocCardList', 'Countdown', 'AboutJsonLd', 'AppJsonLd', 'AppsListJsonLd', 'script', 'style', 'iframe', 'svg', 'nav', 'TypeIcon', 'NewsletterForm', 'Form']);

/** /docs/a/b/ -> /docs/a/b.md */
function markdownPath(permalink) {
    return `${permalink.replace(/\/+$/, '') || '/index'}.md`;
}

/**
 * The public page path. Docs metadata keeps permalinks without the trailing
 * slash that trailingSlash: true adds to the built URL, so links and list
 * lookups go through this.
 */
function pagePath(permalink) {
    return `${permalink.replace(/\/+$/, '')}/`;
}

/** Docs from every docs plugin instance, minus drafts and unlisted pages. */
function collectDocs(plugins) {
    return plugins
        .filter((plugin) => plugin.name === DOCS_PLUGIN)
        .flatMap((plugin) => plugin.content.loadedVersions.flatMap((version) => version.docs.map((doc) => ({
            ...doc,
            pluginId: plugin.options.id,
            version,
        }))))
        .filter((doc) => !doc.unlisted && !doc.draft);
}

async function loadLibraries() {
    const [
        { unified },
        { default: remarkParse },
        { default: remarkMdx },
        { default: remarkGfm },
        { default: remarkDirective },
        { default: remarkFrontmatter },
        { default: remarkComment },
        { default: remarkStringify },
        { toString },
    ] = await Promise.all([
        import('unified'),
        import('remark-parse'),
        import('remark-mdx'),
        import('remark-gfm'),
        import('remark-directive'),
        import('remark-frontmatter'),
        import('@slorber/remark-comment'),
        import('remark-stringify'),
        import('mdast-util-to-string'),
    ]);
    const parser = unified()
        .use(remarkParse)
        .use(remarkMdx)
        .use(remarkGfm)
        .use(remarkDirective)
        .use(remarkFrontmatter)
        .use(remarkComment);
    const stringifier = unified()
        .use(remarkGfm)
        .use(remarkDirective)
        .use(remarkStringify, { bullet: '-', fences: true, listItemIndent: 'one', rule: '-' });
    return { parser, stringifier, toString };
}

/**
 * The "Open in Diagramforce" links of src/data/diagramforceLinks.js (article diagrams, keyed
 * by picture name) and src/data/diagramforcePageLinks.js (the Diagramforce page), in one map.
 * Both are ES modules holding one object of quoted keys and quoted links, which a pattern
 * reads, and their keys do not overlap.
 */
async function loadDiagramLinks(siteDir) {
    const links = new Map();
    for (const file of ['diagramforceLinks.js', 'diagramforcePageLinks.js']) {
        const source = await fs.readFile(path.join(siteDir, 'src', 'data', file), 'utf8').catch(() => '');
        for (const [, , key, , url] of source.matchAll(/^\s*(['"])([^'"]+)\1\s*:\s*(['"])(https:\/\/diagramforce\.com\/[^'"]+)\3/gm)) {
            links.set(key, url);
        }
    }
    return links;
}

/** Value of a JSX attribute: a string, true, { expression } or undefined. */
function attribute(node, name) {
    const found = (node.attributes || []).find((a) => a.type === 'mdxJsxAttribute' && a.name === name);
    if (!found) return undefined;
    if (found.value == null) return true;
    if (typeof found.value === 'string') return found.value;
    return { expression: found.value.value };
}

/** A string attribute, or a quoted string inside an expression. */
function stringAttribute(node, name) {
    const value = attribute(node, name);
    if (typeof value === 'string') return value;
    const quoted = value?.expression && /^\s*(['"`])([\s\S]*)\1\s*$/.exec(value.expression);
    return quoted ? quoted[2] : undefined;
}

/** A string array written as an expression, such as exclude={['/a/', '/b/']}. */
function stringArrayAttribute(node, name) {
    const value = attribute(node, name);
    if (!value?.expression) return [];
    return [...value.expression.matchAll(/(['"`])(.*?)\1/g)].map((match) => match[2]);
}

/**
 * The docs a SidebarDocList shows: every doc under the category with this
 * generated-index permalink, in sidebar order, minus the excluded permalinks.
 * Mirrors src/components/SidebarDocList.jsx, which reads the same sidebar.
 *
 * @param {object} version - The docs version the page belongs to.
 * @param {string} category - Permalink of the category's generated index.
 * @param {string[]} exclude - Permalinks of subcategories or docs to skip.
 * @return {Array<{label: string, permalink: string}>} The docs.
 */
function sidebarDocs(version, category, exclude = []) {
    const trim = (value = '') => value.replace(/\/+$/, '');
    const skip = new Set(exclude.map(trim));
    const byId = new Map(version.docs.map((doc) => [doc.id, doc]));
    const find = (items) => {
        for (const item of items) {
            if (item.type === 'category') {
                if (trim(item.link?.permalink) === trim(category)) return item;
                const found = find(item.items);
                if (found) return found;
            }
        }
        return undefined;
    };
    const collect = (items) => items.flatMap((item) => {
        if (item.type === 'category') return skip.has(trim(item.link?.permalink)) ? [] : collect(item.items);
        if (item.type !== 'doc' && item.type !== 'ref') return [];
        const doc = byId.get(item.id);
        if (!doc || doc.unlisted || doc.draft || skip.has(trim(doc.permalink))) return [];
        return [{ label: item.label || doc.frontMatter?.sidebar_label || doc.title, permalink: doc.permalink }];
    });
    for (const sidebar of Object.values(version.sidebars || {})) {
        const found = find(sidebar);
        if (found) return collect(found.items);
    }
    return [];
}

const text = (value) => ({ type: 'text', value });
const paragraph = (children) => ({ type: 'paragraph', children });
const strong = (children) => ({ type: 'strong', children });
const BLOCKS = new Set(['paragraph', 'table', 'list', 'code', 'blockquote', 'heading', 'thematicBreak', 'html']);

/** Loose text between blocks gets a paragraph of its own, so a table or a list never runs into it. */
function toBlocks(nodes) {
    const out = [];
    let run = [];
    const flush = () => {
        if (run.some((node) => node.type !== 'text' || node.value.trim())) out.push(paragraph(run));
        run = [];
    };
    for (const node of nodes) {
        if (BLOCKS.has(node.type)) {
            flush();
            out.push(node);
        } else {
            run.push(node);
        }
    }
    flush();
    return out;
}

/** The space a line break leaves at the start of the next line would be written as "&#x20;". */
function tidyBreaks(nodes) {
    nodes.forEach((node, idx) => {
        const next = nodes[idx + 1];
        if (node.type === 'break' && next?.type === 'text') next.value = next.value.replace(/^\s+/, '');
    });
    return nodes;
}

/**
 * Converts one MDX file to plain markdown.
 *
 * @param {object} doc - Docs plugin metadata: title, description, permalink, source.
 * @param {object} ctx - siteDir, siteUrl, libraries, and sourceToPermalink.
 * @return {Promise<string>} The markdown.
 */
async function convertDoc(doc, ctx) {
    const filePath = path.join(ctx.siteDir, doc.source.replace(/^@site\//, ''));
    let source = await fs.readFile(filePath, 'utf8');
    // Same preprocessing Docusaurus applies before its own MDX parse.
    source = unwrapMdxCodeBlocks(source);
    source = escapeMarkdownHeadingIds(source);
    source = admonitionTitleToDirectiveLabel(source, ADMONITIONS);

    const pageUrl = ctx.siteUrl + pagePath(doc.permalink);
    const imports = {};

    const resolveUrl = (url) => {
        if (!url || /^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith('//')) return url;
        if (url.startsWith('#')) return pageUrl + url;
        const [pathname, hash] = url.split('#');
        const suffix = hash ? `#${hash}` : '';
        if (/\.mdx?$/.test(pathname)) {
            const candidates = pathname.startsWith('/')
                ? [path.join(ctx.siteDir, pathname), path.join(path.dirname(filePath), pathname)]
                : [path.resolve(path.dirname(filePath), pathname)];
            for (const candidate of candidates) {
                const permalink = ctx.sourceToPermalink.get(candidate);
                if (permalink) return ctx.siteUrl + pagePath(permalink) + suffix;
            }
            return ctx.siteUrl + pathname.replace(/\.mdx?$/, '/') + suffix;
        }
        if (pathname.startsWith('/')) return ctx.siteUrl + pathname.replace(/^\/static\//, '/') + suffix;
        return new URL(url, pageUrl).href;
    };

    /** Static file import path -> public URL: /static/img/a.png -> https://site/img/a.png */
    const assetUrl = (importPath) => ctx.siteUrl + importPath.replace(/^@site/, '').replace(/^\/?static\//, '/').replace(/^(?!\/)/, '/');

    const imageSource = (node) => {
        const img = attribute(node, 'img') ?? attribute(node, 'src');
        if (typeof img === 'string') return resolveUrl(img);
        const expression = img?.expression?.trim();
        if (!expression) return undefined;
        if (imports[expression]) return imports[expression];
        const required = /require\(\s*['"]([^'"]+)['"]\s*\)/.exec(expression);
        return required ? assetUrl(required[1]) : undefined;
    };

    let transformChildren;

    const convertTabs = (node) => {
        const labels = {};
        const values = attribute(node, 'values');
        for (const object of values?.expression?.match(/\{[^{}]*\}/g) || []) {
            const value = /value:\s*(['"`])(.*?)\1/.exec(object)?.[2];
            const label = /label:\s*(['"`])(.*?)\1/.exec(object)?.[2];
            if (value) labels[value] = label ?? value;
        }
        const out = [];
        for (const child of node.children) {
            if (child.type === 'mdxJsxFlowElement' && child.name === 'TabItem') {
                const value = stringAttribute(child, 'value');
                const label = stringAttribute(child, 'label') || labels[value] || value;
                if (label) out.push(paragraph([strong([text(label)])]));
                transformChildren(child);
                out.push(...child.children);
            } else {
                out.push(...convertNode(child)); // eslint-disable-line no-use-before-define
            }
        }
        return out;
    };

    const convertJsx = (node) => {
        const flow = node.type === 'mdxJsxFlowElement';
        // Phrasing content inside a flow position has to sit in a paragraph.
        const place = (nodes) => (flow ? [paragraph(nodes)] : nodes);
        const children = () => {
            transformChildren(node);
            return node.children;
        };
        const inline = () => tidyBreaks(children().flatMap((child) => (child.type === 'paragraph' ? child.children : [child])));

        if (DROP.has(node.name)) return [];
        /**
         * A Diagramforce diagram figure: its light picture with the alt text, then its caption
         * and its "Open in Diagramforce" link, as Diagram.jsx shows them. The link is the link
         * prop (a URL, or pageLinks['key'] on the Diagramforce page), else the one listed under
         * the picture's name. linkDark is left out, as the server HTML carries the light link.
         * A DiagramWithMap adds the link to its whole flow, which its map opens.
         */
        const diagramBlocks = (base, element, name) => {
            const caption = stringAttribute(element, 'caption');
            const picture = paragraph([{ type: 'image', url: resolveUrl(`${base}-light.webp`), alt: stringAttribute(element, 'alt') || '' }]);
            const own = attribute(element, 'link');
            const key = typeof own === 'object' && /\[\s*(['"`])([^'"`]+)\1\s*\]/.exec(own.expression)?.[2];
            const link = typeof own === 'string' ? own : ctx.diagramLinks.get(key || name);
            const wholeFlow = ctx.diagramLinks.get(stringAttribute(element, 'mapLinkName'));
            const footer = [
                ...(caption ? [text(caption)] : []),
                ...(caption && link ? [text(' ')] : []),
                ...(link ? [{ type: 'link', url: link, children: [text('Open in Diagramforce')] }] : []),
                ...(wholeFlow ? [text(' | '), { type: 'link', url: wholeFlow, children: [text('Open the whole flow in Diagramforce')] }] : []),
            ];
            return footer.length ? [picture, paragraph(footer)] : [picture];
        };
        switch (node.name) {
            case 'Tabs':
                return convertTabs(node);
            case 'LeadText': {
                const content = stringAttribute(node, 'content');
                // The copy opens with the description, and the lead text is usually the same sentence.
                if (!content || content.trim() === (doc.description || '').trim()) return [];
                return place([text(content)]);
            }
            case 'Button': {
                const link = stringAttribute(node, 'link');
                return link ? place([{ type: 'link', url: resolveUrl(link), children: [text(stringAttribute(node, 'text') || link)] }]) : [];
            }
            case 'ButtonRow': {
                const links = ['Left', 'Right']
                    .map((side) => [stringAttribute(node, `link${side}`), stringAttribute(node, `text${side}`)])
                    .filter(([link]) => link)
                    .flatMap(([link, label], idx) => [
                        ...(idx ? [text(' | ')] : []),
                        { type: 'link', url: resolveUrl(link), children: [text(label || link)] },
                    ]);
                return links.length ? place(links) : [];
            }
            case 'SidebarDocList': {
                const listed = sidebarDocs(doc.version, stringAttribute(node, 'category'), stringArrayAttribute(node, 'exclude'));
                if (!listed.length) return [];
                return [{
                    type: 'list',
                    ordered: false,
                    spread: false,
                    children: listed.map((item) => ({
                        type: 'listItem',
                        spread: false,
                        children: [paragraph([{ type: 'link', url: ctx.siteUrl + pagePath(item.permalink), children: [text(item.label)] }])],
                    })),
                }];
            }
            case 'Image':
            case 'ZoomImage':
            case 'SharedZoomImage':
            case 'img': {
                const url = imageSource(node);
                return url ? place([{ type: 'image', url, alt: stringAttribute(node, 'alt') || '' }]) : [];
            }
            case 'YouTube': {
                const id = stringAttribute(node, 'videoId');
                const title = stringAttribute(node, 'title') || 'YouTube video';
                return id ? place([text('Video: '), { type: 'link', url: `https://www.youtube.com/watch?v=${id}`, children: [text(title)] }]) : [];
            }
            case 'Email': {
                // Same as the HTML before hydration: no harvestable address.
                const content = inline();
                if (content.length) return place(content);
                const user = stringAttribute(node, 'user');
                return user ? place([text(`${user} [at] ${stringAttribute(node, 'domain') || 'mateuszdabrowski.pl'}`)]) : [];
            }
            case 'Link':
            case 'a': {
                const href = stringAttribute(node, 'to') || stringAttribute(node, 'href');
                // A target written as an expression (href={links.x}) cannot be read here. Its
                // text is a button label, which says nothing without the target, so the copy
                // leaves the element out. An element with no target at all keeps its text.
                const computed = (name) => typeof attribute(node, name) === 'object';
                if (!href && (computed('to') || computed('href'))) return [];
                const content = inline();
                return href ? place([{ type: 'link', url: resolveUrl(href), children: content }]) : place(content);
            }
            case 'br':
                return flow ? [] : [{ type: 'break' }];
            case 'p': {
                const content = inline();
                return content.length ? place(content) : [];
            }
            case 'h1':
                // A page's copy opens with its title already.
                if (doc.isPage) return [];
            // falls through
            case 'h2':
            case 'h3':
            case 'h4':
            case 'h5':
            case 'h6': {
                const content = inline();
                return content.length ? [{ type: 'heading', depth: Number(node.name[1]), children: content }] : [];
            }
            case 'summary': {
                const content = inline();
                return content.length ? place([strong(content)]) : [];
            }
            case 'ul':
            case 'ol': {
                const items = node.children
                    .flatMap((child) => (child.type === 'paragraph' ? child.children : [child]))
                    .filter((child) => child.name === 'li')
                    .map((item) => {
                        transformChildren(item);
                        const blocks = toBlocks(item.children);
                        return { type: 'listItem', spread: blocks.length > 1, children: blocks };
                    });
                return items.length ? [{ type: 'list', ordered: node.name === 'ol', spread: false, children: items }] : children();
            }
            case 'table': {
                const unwrap = (parent) => (parent.children || []).flatMap((child) => (child.type === 'paragraph' ? child.children : [child]));
                const rows = [];
                const collect = (parent) => {
                    for (const child of unwrap(parent)) {
                        if (child.name === 'tr') rows.push(child);
                        else if (['thead', 'tbody', 'tfoot'].includes(child.name)) collect(child);
                    }
                };
                collect(node);
                const cell = (item) => {
                    transformChildren(item);
                    return { type: 'tableCell', children: unwrap(item) };
                };
                const tableRows = rows.map((row) => ({
                    type: 'tableRow',
                    children: unwrap(row).filter((child) => child.name === 'th' || child.name === 'td').map(cell),
                }));
                return tableRows.length ? [{ type: 'table', align: [], children: tableRows }] : children();
            }
            case 'strong':
            case 'b':
                return place([strong(inline())]);
            case 'em':
            case 'i':
                return place([{ type: 'emphasis', children: inline() }]);
            case 'code': {
                // <code>{'<script>'}</code> holds its text as a quoted expression.
                const only = node.children.length === 1 ? node.children[0] : null;
                const quoted = only && /Expression$/.test(only.type) && /^\s*(['"`])([\s\S]*)\1\s*$/.exec(only.value);
                return place([{ type: 'inlineCode', value: quoted ? quoted[2] : ctx.toString(node) }]);
            }
            case 'AppHero':
            case 'Hero':
            case 'FeatureRow':
            case 'Feature': {
                // src/components/AppPage.jsx: the text is the children, the picture is src and alt.
                const blocks = toBlocks(children());
                const diagram = stringAttribute(node, 'diagram');
                if (diagram) return [...blocks, ...diagramBlocks(diagram, node)];
                const url = imageSource(node);
                // src2 and alt2: a second picture beside the first (two watch screens on the Shelf page).
                const second = stringAttribute(node, 'src2');
                const pictures = [];
                if (url) pictures.push(paragraph([{ type: 'image', url, alt: stringAttribute(node, 'alt') || '' }]));
                if (second) pictures.push(paragraph([{ type: 'image', url: resolveUrl(second), alt: stringAttribute(node, 'alt2') || '' }]));
                return [...blocks, ...pictures];
            }
            case 'LiveVersion': {
                // src/components/AppPage.jsx: the app's newest release and its date.
                const latest = ctx.releases.find((row) => row.app === stringAttribute(node, 'app'));
                return latest ? place([text(`${latest.label}.`)]) : [];
            }
            case 'RecentReleases': {
                // src/components/AppPage.jsx: the app's releases, each a heading with its date, the
                // summary and the notes. The page opens the newest two, and the copy lists them all.
                const app = stringAttribute(node, 'app');
                const inlineOf = (pieces) => pieces.map((piece) => (typeof piece === 'string'
                    ? text(piece)
                    : { type: 'link', url: resolveUrl(piece.to), children: [text(piece.text)] }));
                return ctx.releases.filter((row) => row.app === app).flatMap((row) => [
                    { type: 'heading', depth: 3, children: [text(`${row.title}, released ${ukDate(row.date)}`)] },
                    paragraph(inlineOf(row.change)),
                    ...(row.notes.length ? [{
                        type: 'list',
                        ordered: false,
                        spread: false,
                        children: row.notes.map((note) => ({ type: 'listItem', spread: false, children: [paragraph(inlineOf(note))] })),
                    }] : []),
                ]);
            }
            case 'CardPicture': {
                // src/components/AppPage.jsx: a picture at the top of a card, with no text of its own.
                const url = imageSource(node);
                return url ? [paragraph([{ type: 'image', url, alt: stringAttribute(node, 'alt') || '' }])] : [];
            }
            case 'Diagram':
            case 'DiagramWithMap': {
                // src/components/Diagram.jsx: the picture is named by src, or by name in static/img/article/.
                const name = stringAttribute(node, 'name');
                const base = stringAttribute(node, 'src') || (name && `/img/article/${name}`);
                return base && flow ? diagramBlocks(base, node, name) : [];
            }
            case 'DownloadFile': {
                // The file in SQL Studio's repository, as src/components/DownloadFile.jsx links it.
                const file = stringAttribute(node, 'path');
                const content = inline();
                if (!file) return place(content);
                const label = content.length ? content : [{ type: 'inlineCode', value: file.split('/').pop() }];
                return place([{ type: 'link', url: `https://raw.githubusercontent.com/MateuszDabrowski/sqlstudio/main/${file}`, children: label }]);
            }
            default:
                return flow ? toBlocks(children()) : children();
        }
    };

    const convertNode = (node) => {
        switch (node.type) {
            case 'yaml':
            case 'toml':
            case 'mdxjsEsm':
            case 'mdxFlowExpression':
            case 'mdxTextExpression':
                return [];
            case 'mdxJsxFlowElement':
            case 'mdxJsxTextElement':
                return convertJsx(node);
            case 'containerDirective':
                if (ADMONITIONS.includes(node.name)) {
                    transformChildren(node);
                    const [first, ...rest] = node.children;
                    const hasLabel = first?.type === 'paragraph' && first.data?.directiveLabel;
                    const name = node.name.charAt(0).toUpperCase() + node.name.slice(1);
                    const heading = hasLabel ? [text(`${name}: `), ...first.children] : [text(name)];
                    return [{ type: 'blockquote', children: [paragraph([strong(heading)]), ...(hasLabel ? rest : node.children)] }];
                }
                break;
            case 'heading': {
                const last = node.children[node.children.length - 1];
                if (last?.type === 'text') last.value = last.value.replace(/\s*\{#[^}]*\}\s*$/, '');
                break;
            }
            case 'link':
            case 'image':
            case 'definition':
                node.url = resolveUrl(node.url);
                break;
            default:
                break;
        }
        if (node.children) transformChildren(node);
        return [node];
    };

    transformChildren = (parent) => {
        parent.children = parent.children.flatMap(convertNode);
    };

    const tree = ctx.parser.parse(source);
    // :product[...] markers become the current name, with "(formerly ...)" on first mention.
    transformProductNames(tree, { mode: 'text' });
    // :credits[...] markers become the plain figure.
    transformCreditFigures(tree, { mode: 'text' });
    for (const node of tree.children) {
        if (node.type === 'mdxjsEsm') {
            for (const [, name, from] of node.value.matchAll(/import\s+(\w+)\s+from\s+['"]([^'"]+)['"]/g)) {
                if (/\.(png|jpe?g|webp|gif|svg)$/i.test(from)) imports[name] = assetUrl(from);
            }
        }
    }
    transformChildren(tree);
    const body = String(ctx.stringifier.stringify(tree)).replace(/\n{3,}/g, '\n\n').trim();

    const updated = doc.lastUpdatedAt ? new Date(doc.lastUpdatedAt).toISOString().slice(0, 10) : null;
    const header = [
        `# ${doc.title}`,
        doc.description ? `> ${doc.description}` : null,
        [
            `Source: ${pageUrl}`,
            'Author: Mateusz Dąbrowski',
            updated ? `Last updated: ${updated}` : null,
            'Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)',
        ].filter(Boolean).join('  \n'),
    ].filter(Boolean).join('\n\n');
    return `${header}\n\n${body}\n`;
}

/**
 * Groups docs by their sidebar category, in sidebar order. A doc listed twice
 * (its cloud folder and the Webinars or Ideas index) stays in the first group.
 */
function groupBySidebar(docs) {
    const byId = new Map(docs.map((doc) => [`${doc.pluginId}:${doc.id}`, doc]));
    const placed = new Set();
    const sections = [];
    // Pre-order: a category's section is pushed before its subcategories'.
    const walk = (items, trail, pluginId, linkedDocId) => {
        const section = { title: trail.join(' > ') || 'Docs', entries: [] };
        sections.push(section);
        const add = (id) => {
            const doc = byId.get(`${pluginId}:${id}`);
            if (doc && !placed.has(doc)) {
                placed.add(doc);
                section.entries.push(doc);
            }
        };
        if (linkedDocId) add(linkedDocId);
        for (const item of items) {
            if (item.type === 'category') {
                walk(item.items, [...trail, item.label], pluginId, item.link?.type === 'doc' ? item.link.id : undefined);
            } else if (item.type === 'doc' || item.type === 'ref') {
                add(item.id);
            }
        }
    };
    const versions = new Set(docs.map((doc) => doc.version));
    for (const version of versions) {
        const pluginId = docs.find((doc) => doc.version === version).pluginId;
        for (const sidebar of Object.values(version.sidebars || {})) walk(sidebar, [], pluginId);
    }
    return {
        sections: sections.filter((section) => section.entries.length),
        unplaced: docs.filter((doc) => !placed.has(doc)),
    };
}

module.exports = function llmsTxtPlugin(context, options) {
    const {
        title = context.siteConfig.title,
        summary = '',
        details = '',
        htmlOnly = [],
        optional = [],
        links = [],
    } = options;
    const siteUrl = context.siteConfig.url.replace(/\/+$/, '');

    return {
        name: PLUGIN_NAME,

        // The DocItem footer reads this to add <link rel="alternate"> only where a copy exists.
        async contentLoaded({ actions }) {
            actions.setGlobalData({ htmlOnly });
        },

        async postBuild({ outDir, plugins }) {
            const libraries = await loadLibraries();
            const docs = collectDocs(plugins);
            const sourceToPermalink = new Map(docs.map((doc) => [
                path.join(context.siteDir, doc.source.replace(/^@site\//, '')),
                doc.permalink,
            ]));
            const diagramLinks = await loadDiagramLinks(context.siteDir);
            const releases = await loadAppReleases(context.siteDir);
            const ctx = { siteDir: context.siteDir, siteUrl, sourceToPermalink, diagramLinks, releases, ...libraries };

            const htmlOnlyPaths = htmlOnly.map(pagePath);
            const withCopy = docs.filter((doc) => !htmlOnlyPaths.includes(pagePath(doc.permalink)));
            // MDX pages with a title (the app pages), in the shape convertDoc takes a doc in.
            const pages = plugins
                .filter((plugin) => plugin.name === PAGES_PLUGIN)
                .flatMap((plugin) => plugin.content || [])
                .filter((page) => page.type === 'mdx' && !page.unlisted && page.frontMatter?.title)
                .map((page) => ({
                    ...page,
                    title: page.frontMatter.title,
                    description: page.frontMatter.description,
                    isPage: true,
                }));
            for (const page of pages) {
                sourceToPermalink.set(path.join(context.siteDir, page.source.replace(/^@site\//, '')), page.permalink);
            }
            const pagesWithCopy = pages.filter((page) => !htmlOnlyPaths.includes(pagePath(page.permalink)));
            const copies = new Map();
            await Promise.all([...withCopy, ...pagesWithCopy].map(async (doc) => {
                const markdown = await convertDoc(doc, ctx);
                copies.set(doc, markdown);
                const file = path.join(outDir, markdownPath(doc.permalink));
                await fs.mkdir(path.dirname(file), { recursive: true });
                await fs.writeFile(file, markdown);
            }));

            const entry = (doc) => {
                const url = siteUrl + (copies.has(doc) ? markdownPath(doc.permalink) : pagePath(doc.permalink));
                return `- [${doc.title}](${url})${doc.description ? `: ${doc.description}` : ''}`;
            };
            const { sections, unplaced } = groupBySidebar(docs);
            const optionalPaths = optional.map(pagePath);
            const isOptional = (doc) => optionalPaths.includes(pagePath(doc.permalink));

            const extra = (section) => links
                .filter((link) => link.section === section)
                .map((link) => `- [${link.title}](${link.url.startsWith('/') ? siteUrl + link.url : link.url})${link.description ? `: ${link.description}` : ''}`);

            const lines = [`# ${title}`, ''];
            if (summary) lines.push(`> ${summary}`, '');
            if (details) lines.push(details.trim(), '');
            for (const section of sections) {
                const entries = section.entries.filter((doc) => !isOptional(doc));
                if (entries.length) lines.push(`## ${section.title}`, '', ...entries.map(entry), '');
            }
            const more = unplaced.filter((doc) => !isOptional(doc));
            if (more.length) lines.push('## More', '', ...more.map(entry), '');
            const apps = [
                ...extra('Apps'),
                ...pages.map(entry),
            ];
            if (apps.length) lines.push('## Apps', '', ...apps, '');
            const optionalDocs = docs.filter(isOptional);
            if (optionalDocs.length) lines.push('## Optional', '', ...optionalDocs.map(entry), '');
            await fs.writeFile(path.join(outDir, 'llms.txt'), lines.join('\n'));

            // Everything with a copy, in llms.txt order: the docs, then the pages.
            const ordered = [...sections.flatMap((section) => section.entries), ...unplaced, ...pages].filter((doc) => copies.has(doc) && !isOptional(doc));
            await fs.writeFile(
                path.join(outDir, 'llms-full.txt'),
                `${ordered.map((doc) => copies.get(doc).trim()).join('\n\n---\n\n')}\n`,
            );
        },
    };
};

