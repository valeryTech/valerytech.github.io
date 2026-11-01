import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { maxDescription } from '../support/description-limits.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const output = path.join(root, 'public');
const normalize = (route) => decodeURIComponent(route).replace(/\/$/, '') || '/';
const origin = 'https://valery.tech';
const extractLinks = (document) => [...document.matchAll(/\bhref=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)]
  .map((match) => new URL((match[1] ?? match[2] ?? match[3]).replaceAll('&amp;', '&'), origin));
const extractMarkdownLinks = (document) => [...document.matchAll(/\]\(([^)]+)\)/g)].map((match) => new URL(match[1], origin));
const mainContent = (document) => document.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
const isAlias = (document) => /<meta\b[^>]*\bhttp-equiv=["']?refresh["']?[\s>]/i.test(document);
// Descriptions are rewritten in the notes, so the checks read the current wording instead of quoting it.
const descriptionOf = (filename) => readFileSync(path.join(root, 'content', filename), 'utf8').match(/^description: "(.+)"$/m)[1].replace(/\\(["\\])/g, '$1');
const plainText = (html) => html.replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(code)).replace(/&[lr]squo;/g, "'").replace(/&[lr]dquo;/g, '"').replaceAll('&mldr;', '...').replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&').replace(/[‘’]/g, "'").replace(/[“”]/g, '"');

function outputFile(route) {
  const relative = decodeURIComponent(route).replace(/^\//, '');
  return path.join(output, /\.[^/]+$/.test(route) ? relative : `${relative}/index.html`);
}

function files(directory) {
  return readdirSync(directory).flatMap((name) => {
    const filename = path.join(directory, name);
    return statSync(filename).isDirectory() ? files(filename) : [filename];
  });
}

// Discover maps exactly as a reader would: follow links from the main map.
function discoverMaps() {
  const documents = new Map();
  const pending = ['/agent-map/'];
  while (pending.length) {
    const route = pending.shift();
    if (documents.has(route)) continue;
    const document = mainContent(readFileSync(outputFile(route), 'utf8'));
    assert.ok(document, `HTML map must have readable main content: ${route}`);
    documents.set(route, document);
    for (const link of extractLinks(document)) {
      if (link.pathname.startsWith('/agent-map/') && !documents.has(link.pathname)) pending.push(link.pathname);
    }
  }
  return documents;
}

const maps = discoverMaps();
const main = maps.get('/agent-map/');
const links = [...maps.values()].flatMap(extractLinks);
const mappedPaths = new Set(links.map((link) => normalize(link.pathname)));
const collections = ['ai', 'ai-engineering', 'engineering', 'system-design', 'projects', 'functional-programming', 'type-driven-design'];
// Clients that fetch pages for a model often keep only the first 40,000 characters.
// Fetched links gain the site address, about 3,000 characters on the main map.
const maxMainMap = 35_000;
const maxOutline = 15_000;
const firstSentence = (filename) => plainText(descriptionOf(filename)).match(/^.+?[.!?](?=\s|$)/)[0];

test('the main map opens with the main collections, outlines every other one and links their full maps', () => {
  assert.match(main, /<h1\b[^>]*>[^<]+website map for agents<\/h1>/);
  const text = readFileSync(outputFile('/llms.txt'), 'utf8');
  assert.ok(text.length < maxMainMap, 'The main map must stay well inside what clients keep of a long page');
  const headings = [...text.matchAll(/^(?:## (.+)|### \[.+\]\((.+)\))$/gm)].map(([, group, route]) => group ?? route);
  assert.deepEqual(headings, [
    'Main collections', '/ai/', '/ai-engineering/', '/system-design/', '/projects/',
    'Main documents',
    'Other collections', '/dialogue-systems/', '/engineering/', '/functional-programming/', '/type-driven-design/',
    'Website information',
  ]);
  assert.ok(text.slice(0, 1000).includes('The main collections are [AI](/ai/), [AI Engineering](/ai-engineering/), [System Design](/system-design/) and [Projects](/projects/).'), 'The introduction names the main collections');

  const paths = extractLinks(main).map((link) => link.pathname);
  for (const section of collections) {
    for (const route of [`/${section}/`, `/agent-map/${section}/`, `/${section}/llms.txt`]) assert.ok(paths.includes(route), `Missing from the main map: ${route}`);
  }
  // Main collections list the subsections of every section, the others only their sections.
  for (const route of ['/ai-engineering/evaluation/theoretical-methodology/', '/ai/props/concepts/', '/ai/product/discovery/', '/system-design/projects/url-shortener/', '/projects/code-intelligence/repository-expert/', '/dialogue-systems/intent-usage/']) assert.ok(paths.includes(route), `Missing from the outline: ${route}`);
  assert.ok(plainText(main).includes(plainText(descriptionOf('ai/_index.md'))), 'Main collections carry their whole description');
  assert.ok(!plainText(main).includes(plainText(descriptionOf('engineering/_index.md'))), 'Other collections carry only the first sentence');
  assert.ok(plainText(main).includes(firstSentence('ai/props/_index.md')), 'Sections carry the first sentence of their description');
  assert.ok(!plainText(main).includes(plainText(descriptionOf('ai/props/_index.md'))), 'Whole section descriptions belong to the collection maps');
});

test('every note chosen for the main map still exists', () => {
  const settings = readFileSync(path.join(root, 'data/agent_navigation.toml'), 'utf8');
  const chosen = settings.match(/^main_documents = \[([\s\S]*?)^\]/m)[1].match(/"[^"]+"/g).map((entry) => JSON.parse(entry));
  const documents = readFileSync(outputFile('/llms.txt'), 'utf8').match(/^## Main documents\n([\s\S]*?)^## /m)[1];
  assert.deepEqual(extractMarkdownLinks(documents).map((link) => link.pathname), chosen.map((route) => `${route}/`));
});

test('each collection map opens with a short outline of all its sections', () => {
  for (const section of collections) {
    const markdown = readFileSync(outputFile(`/${section}/llms.txt`), 'utf8');
    const listing = markdown.indexOf('\n## All notes\n');
    assert.ok(markdown.indexOf('\n## Outline\n') > 0 && listing > 0, `${section} needs an outline before its notes`);
    assert.ok(Buffer.byteLength(markdown.slice(0, listing)) < maxOutline, `The ${section} outline must stay short`);
    const outline = new Set(extractMarkdownLinks(markdown.slice(0, listing)).map((link) => link.pathname));
    // Sections are second-level headings in the listing and their subsections third-level ones.
    for (const [, route] of markdown.slice(listing).matchAll(/^#{2,3} \[.*\]\((\/[^)]+)\)/gm)) {
      assert.ok(outline.has(route), `Missing from the ${section} outline: ${route}`);
    }
  }
});

test('text maps contain plain characters instead of HTML entities', () => {
  for (const route of ['/llms.txt', ...collections.map((section) => `/${section}/llms.txt`)]) {
    assert.doesNotMatch(readFileSync(outputFile(route), 'utf8'), /&(?:#\d+|quot|amp);/, route);
  }
});

test('only the main index and seven merged collection maps are generated', () => {
  const expected = ['/agent-map/', '/agent-map/ai/', '/agent-map/ai-engineering/', '/agent-map/engineering/', '/agent-map/system-design/', '/agent-map/projects/', '/agent-map/functional-programming/', '/agent-map/type-driven-design/'];
  assert.deepEqual([...maps.keys()].sort(), expected.sort());
  const ai = extractLinks(maps.get('/agent-map/ai/'));
  assert.ok(ai.some((link) => link.pathname === '/ai/product/discovery/design-inquiry/analysis-or-operation-model/'));
  const aiEngineering = extractLinks(maps.get('/agent-map/ai-engineering/'));
  assert.ok(aiEngineering.some((link) => link.pathname === '/ai-engineering/evaluation/theoretical-methodology/framework/usage/rfc-v1-4/'));
  assert.ok(!ai.some((link) => link.pathname === '/agent-map/ai/discovery/'));
  assert.ok(!ai.some((link) => link.pathname.startsWith('/system-design/')));
  for (const [route, document] of maps) {
    if (route === '/agent-map/') continue;
    assert.ok(extractLinks(document).some((link) => link.pathname === '/agent-map/'), `Missing main map link: ${route}`);
  }
  assert.ok(!extractLinks(main).some((link) => link.pathname === '/404.html'));
  assert.doesNotMatch(main, /Page not found/);
  assert.ok(extractLinks(main).some((link) => link.pathname === '/research/'));
  assert.ok(!extractLinks(main).some((link) => ['/blog/', '/topics/'].includes(link.pathname)));
});

test('following the maps covers current published material, excluding aliases, utilities and templates', () => {
  for (const document of maps.values()) assert.doesNotMatch(document, /\{\{/);
  for (const filename of files(output).filter((filename) => filename.endsWith('.html'))) {
    let route = `/${path.relative(output, filename).split(path.sep).join('/')}`;
    route = route.replace(/\/index\.html$/, '/');
    // Pagination repeats a collection already in the maps.
    if (/\/page\/\d+\/$/.test(route)) continue;
    if (route === '/404.html') continue;
    // Hugo aliases preserve old addresses without advertising them in the maps.
    if (isAlias(readFileSync(filename, 'utf8'))) continue;
    // HTML attachments are resources of a mapped article, not separate articles.
    const attachment = route.match(/^(.*)\/([^/]+)\.assets\//);
    if (attachment) route = attachment[2] === '_index' ? `${attachment[1]}/` : `${attachment[1]}/${attachment[2]}/`;
    assert.ok(mappedPaths.has(normalize(route)), `Missing website route: ${route}`);
  }
  const generated = files(path.join(output, 'agent-map')).filter((filename) => filename.endsWith('.html'));
  assert.equal(maps.size, generated.length, 'Every generated map must be reachable from the main map');
});

test('maps distinguish preferred entry points, published drafts, and archived history without guessing from version names', () => {
  const systemDesign = maps.get('/agent-map/system-design/');
  assert.match(systemDesign, /href=["']?\/system-design\/interview\/study-and-practice\/["']?>[^<]+<\/a> <strong>\[Canonical\]<\/strong>/);
  assert.match(systemDesign, /href=["']?\/system-design\/archive\/study-plan-v0\/["']?>[^<]+<\/a> <strong>\[Archived\]<\/strong>/);
  const engineering = maps.get('/agent-map/engineering/');
  assert.match(engineering, /href=["']?\/engineering\/architecture\/architecture\/["']?>[^<]+<\/a> <strong>\[Draft\]<\/strong>/);
  const versioned = maps.get('/agent-map/ai-engineering/').match(/<li><a href=["']?\/ai-engineering\/evaluation\/framework-v1\/reading-guide\/["']?>[\s\S]*?<\/li>/)?.[0];
  assert.ok(versioned, 'Versioned documents remain discoverable');
  assert.doesNotMatch(versioned, /\[(Canonical|Archived|Draft)\]/);
});

test('Design Research keeps its sidebar reading guide and has a separate section index', () => {
  const html = readFileSync(outputFile('/ai/design-research/'), 'utf8');
  const sidebar = html.match(/<nav\b[^>]*class=["']section-nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(sidebar, 'The sidebar must be present');
  assert.ok(extractLinks(sidebar).some((link) => link.pathname === '/ai/design-research/'), 'The section name opens its own overview');
  assert.equal(extractLinks(sidebar).filter((link) => link.pathname === '/ai/design-research/00-index/').length, 1, 'The introductory document remains available once');
  assert.match(sidebar, />Collection Index<\/a>/);
  const content = mainContent(html);
  assert.match(content, /<h1>Design Research<\/h1>/);
  assert.match(content, /Start here/);
  assert.ok(extractLinks(content).some((link) => link.pathname === '/ai/design-research/00-index/'));
  assert.match(content, /Explore this section/);
  assert.doesNotMatch(content, /<h2\b[^>]*>Suggested reading path/);
});

test('collection indexes present grouped notes with the same descriptions as their assembled maps', () => {
  for (const section of ['ai', 'ai-engineering', 'engineering', 'system-design', 'projects', 'functional-programming', 'type-driven-design']) {
    const html = mainContent(readFileSync(outputFile(`/${section}/`), 'utf8'));
    assert.equal((html.match(/<h1\b/g) || []).length, 1, section);
    assert.match(html, /Explore this section/);
    assert.match(html, /section-map-description/);
    const paths = new Set(extractLinks(html).map((link) => link.pathname));
    for (const link of extractLinks(maps.get(`/agent-map/${section}/`))) {
      if (link.pathname.startsWith(`/${section}/`) && link.pathname !== `/${section}/` && !link.pathname.endsWith('/llms.txt')) {
        assert.ok(paths.has(link.pathname), `Missing note or subsection from ${section} index: ${link.pathname}`);
      }
    }
  }
  const ai = plainText(mainContent(readFileSync(outputFile('/ai/'), 'utf8')));
  const description = descriptionOf('ai/design/ai-system-design/representations-composition-and-understanding.md');
  assert.ok(ai.includes(description), 'The section index should show the note description');
  assert.ok(plainText(maps.get('/agent-map/ai/')).includes(description), 'The assembled map should use the same description');
});

test('migrated documents have curated descriptions, including honest descriptions for placeholders', () => {
  const engineering = maps.get('/agent-map/engineering/');
  assert.ok(plainText(engineering).includes(descriptionOf('engineering/aha-programming.md')), 'The map should show the note description');
  const sql = engineering.match(/<li><a href=["']?\/engineering\/topics\/sql\/["']?>[\s\S]*?<\/li>/)?.[0];
  assert.ok(sql, 'The SQL placeholder must remain discoverable');
  assert.match(sql, /placeholder/i, 'The description must identify the SQL page as a placeholder');
  for (const collection of ['ai', 'ai-engineering', 'engineering', 'system-design', 'projects']) {
    // Sections with `agent_map_descriptions = false` in config/_default/hugo.toml are listed by title only.
    const titleOnly = ['content/ai-engineering/agents/system-prompts/'].map((prefix) => path.join(root, prefix));
    const articles = files(path.join(root, 'content', collection)).filter((filename) => filename.endsWith('.md') && path.basename(filename) !== '_index.md' && !titleOnly.some((prefix) => filename.startsWith(prefix)));
    assert.ok(articles.length > 0, `No articles found in ${collection}`);
    for (const filename of articles) {
      const description = readFileSync(filename, 'utf8').match(/^description: "(.+)"$/m)?.[1];
      assert.ok(description?.trim() && description !== 'Default Description', `Missing curated description: ${filename}`);
      assert.ok(description.length <= maxDescription, `Description should fit the map: ${filename}`);
    }
  }
});

test('Hugo renders the assembled Markdown and retains the text download URLs', () => {
  for (const [route, document] of maps) {
    const section = route.slice('/agent-map/'.length).replace(/\/$/, '');
    const prefix = section ? `/${section}` : '';
    const markdown = readFileSync(outputFile(`${prefix}/site-map.md`), 'utf8');
    const source = readFileSync(path.join(root, 'content/agent-map', section ? `${section}.md` : '_index.md'), 'utf8');
    assert.ok(source.endsWith(markdown), `Markdown input is stale: ${route}`);
    assert.equal(markdown, readFileSync(outputFile(`${prefix}/llms.txt`), 'utf8'));
    assert.deepEqual(extractLinks(document).map((link) => link.pathname), extractMarkdownLinks(markdown).map((link) => link.pathname), `HTML should preserve all Markdown navigation links: ${route}`);
    assert.doesNotMatch(document, /^# |\]\(\//m, `Map must be rendered HTML: ${route}`);
  }
  assert.ok(plainText(maps.get('/agent-map/system-design/')).includes(descriptionOf('system-design/nfr/consistency.md')), 'The rendered map should show the note description');
});

test('all map links lead directly to current pages and expose no legacy or repository navigation', () => {
  assert.ok(links.length > 0);
  for (const link of links) {
    assert.equal(link.origin, origin, `Unexpected external navigation link: ${link}`);
    assert.ok(statSync(outputFile(link.pathname)).isFile(), `Missing destination: ${link}`);
    assert.ok(!isAlias(readFileSync(outputFile(link.pathname), 'utf8')), `Alias in map: ${link}`);
  }
  for (const document of maps.values()) assert.doesNotMatch(document, /Legacy URLs and redirects|\/Users\/|SOURCE_NOTES|\.\.\/content\/|file:\/\//);
});

test('pages expose the main map in the footer and their collection map in metadata', () => {
  const pages = [
    ['index.html', '/agent-map/'],
    ['ai-engineering/working-assumptions/index.html', '/agent-map/ai-engineering/'],
    ['system-design/nfr/consistency/index.html', '/agent-map/system-design/'],
    ['about/index.html', '/agent-map/'],
    ['agent-map/ai/index.html', '/agent-map/ai/']
  ];
  for (const [relative, mapRoute] of pages) {
    const html = readFileSync(path.join(output, relative), 'utf8');
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
    assert.ok(footer?.includes('/agent-map/'), `Main map missing from footer: ${relative}`);
    assert.ok(footer?.includes('Agent map'), `Footer label missing: ${relative}`);
    const mapLinks = html.match(/<link\b[^>]*>/g) || [];
    assert.ok(mapLinks.some((link) => /rel=["']?sitemap["']?[\s>]/.test(link) && /type=["']?text\/html["']?[\s>]/.test(link) && extractLinks(link)[0]?.pathname === mapRoute), `HTML collection map missing from metadata: ${relative}`);
  }
});

test('every page puts its article before the navigation panes', () => {
  // A collection, a section, a deep note, a note without an outline, and the pages outside the collections.
  const routes = ['/', '/ai/', '/ai-engineering/evaluation/', '/ai/props/understanding/', '/ai-engineering/evaluation/theoretical-methodology/framework/usage/rfc-v1-4/', '/engineering/topics/sql/', '/about/', '/privacy/', '/settings/', '/research/', '/agent-map/', '/agent-map/ai/', '/404.html'];
  for (const route of routes) {
    const html = readFileSync(outputFile(route), 'utf8');
    const start = html.search(/<main\b/);
    const end = html.indexOf('</main>');
    // The 404 page has no marker and paints once parsing ends.
    const painted = html.search(/\bid=["']?site-render-ready\b/);
    assert.ok(start > 0 && end > start, `Missing main content: ${route}`);
    assert.ok(painted > end || route === '/404.html', `Missing first-paint marker: ${route}`);
    for (const pane of ['site-navigation', 'page-outline', 'site-outline-popover']) {
      const position = html.search(new RegExp(`<\\w+ [^>]*\\bid=["']?${pane}["'\\s>]`));
      if (pane === 'site-navigation') assert.ok(position > 0, `Missing sidebar: ${route}`);
      assert.ok(position < 0 || position > end, `The article must precede ${pane}: ${route}`);
      assert.ok(painted < 0 || position < painted, `The first paint must wait for ${pane}: ${route}`);
    }
    const header = html.slice(html.search(/<body\b/), start).replace(/<(script|style|svg|template)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    assert.ok(header.length < 1500, `Only the site header may come before the article (${header.length} characters): ${route}`);
  }
});

test('the homepage opens with a map of every collection', () => {
  const html = readFileSync(outputFile('/'), 'utf8');
  const content = mainContent(html);
  const map = content.match(/<section class=["']?homepage-map\b[\s\S]*?<\/section>/)?.[0];
  assert.ok(map, 'The homepage must contain the site map');

  const paths = extractLinks(map).map((link) => link.pathname);
  for (const route of ['/agent-map/', '/llms.txt', '/dialogue-systems/', ...[...maps.keys()].filter((key) => key !== '/agent-map/').map((key) => key.replace('/agent-map', ''))]) {
    assert.ok(paths.includes(route), `The homepage map must link ${route}`);
  }
  for (const route of ['/ai-engineering/evaluation/theoretical-methodology/', '/ai/props/concepts/']) {
    assert.ok(paths.includes(route), `Expanded sections list their subsections: ${route}`);
  }
  for (const route of ['/research/', '/ai-engineering/other/', '/ai/props/input/', '/system-design/archive/', '/system-design/to-sort/', '/system-design/integrated-test-pages/']) {
    assert.ok(!paths.includes(route), `The homepage map leaves out ${route}`);
  }
  assert.equal(paths.length, new Set(paths).size, 'Each section appears once');
  const order = [...map.matchAll(/<h3><a href=["']?([^"'\s>]+)/g)].map(([, route]) => route);
  assert.deepEqual(order.slice(0, 4), ['/ai/', '/ai-engineering/', '/system-design/', '/projects/'], 'The main collections come first, as in llms.txt');
});

test('no static mount covers the notes, so the preview shows edits to them', () => {
  // Hugo's server treats every file below a static mount's folder as static, whatever `files` excludes.
  const mounts = readFileSync(path.join(root, 'config/_default/module.toml'), 'utf8').split('[[mounts]]').slice(1);
  const staticSources = mounts.filter((mount) => /^target = "static/m.test(mount)).map((mount) => mount.match(/^source = "([^"]+)"/m)[1]);
  assert.ok(staticSources.length > 0, 'The static mounts must be readable');
  assert.deepEqual(staticSources.filter((source) => /^content(?:\/|$)/.test(source)), []);
});

test('the homepage map stays out of the search index', () => {
  const home = JSON.parse(readFileSync(path.join(output, 'search-index.json'), 'utf8')).find((entry) => entry.permalink === '/');
  assert.match(home.content, /I build and explore/);
  assert.doesNotMatch(home.content, /Theoretical Methodology for AI Evaluation/);
});
