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
const plainText = (html) => html.replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(code)).replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&').replace(/[‘’]/g, "'").replace(/[“”]/g, '"');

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

test('the main map stays short and links to section maps and selected documents', () => {
  assert.match(main, /<h1\b[^>]*>[^<]+website map for agents<\/h1>/);
  // Links and headings stay under 5250 bytes; each of the three "Start here" entries adds one description.
  assert.ok(Buffer.byteLength(main) < 5250 + 3 * maxDescription, 'Main map should remain a short discovery index');
  assert.ok(extractLinks(main).length < 40, 'Main map should not become a full article inventory');
  assert.match(main, /<h2\b[^>]*>Main documents<\/h2>/);
  assert.match(main, /\/ai-engineering\/working-assumptions\//);
  for (const section of ['ai', 'ai-engineering', 'engineering', 'system-design', 'projects', 'functional-programming', 'type-driven-design']) {
    assert.ok(extractLinks(main).some((link) => link.pathname === `/agent-map/${section}/`));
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
      if (link.pathname.startsWith(`/${section}/`) && link.pathname !== `/${section}/`) {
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
