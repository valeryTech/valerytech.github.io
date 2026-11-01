// EPUB and FB2 books for the reader in pdf-reader.mjs. foliate-js parses a book and lays it out as
// pages that fit the reader; this module adds the reader's colors, text size, keys and find.

const FOLIATE_ROOT = "/vendor/foliate-js/";
const TEXT_SIZES = [70, 80, 90, 100, 110, 125, 150, 175, 200];
const FIND_DELAY = 200;
const XHTML = "application/xhtml+xml";
const XHTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
const SVG = "image/svg+xml";
// Book pages load with the site's origin, so they may use only what the book itself carries, and
// no scripts.
const PAGE_POLICY = [
  "default-src 'none'",
  "img-src blob: data:",
  "media-src blob: data:",
  "font-src blob: data:",
  "style-src blob: 'unsafe-inline'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

// Stored files have neutral names, so the contents tell a book from a PDF.
export function bookType(bytes) {
  const text = (start, end) => new TextDecoder("latin1").decode(bytes.subarray(start, end));
  if (text(0, 4) === "PK\x03\x04") {
    // A zipped FB2 holds one .fb2 file; every other archive is read as an EPUB.
    const nameLength = bytes[26] + 256 * bytes[27];
    return /\.fb2$/i.test(text(30, 30 + nameLength)) ? "fbz" : "epub";
  }
  return /<FictionBook[\s>]/.test(text(0, 4096)) ? "fb2" : null;
}

// Matches the words of a query across the line breaks and tags of the book's markup.
export function findPattern(query) {
  const words = query.trim().split(/\s+/);
  return new RegExp(
    words.map((word) => word.replace(/[\\^$.*+?()[\]{}|/]/g, "\\$&")).join("\\s+"),
    "giu",
  );
}

function lockPage(source, type, isPage) {
  let doc = new DOMParser().parseFromString(source, type);
  if (type === SVG) {
    // Inside an image an SVG runs nothing; as a page of its own it needs a head for the policy.
    if (!isPage) return { data: source, type };
    const page = document.implementation.createHTMLDocument("");
    page.body.append(page.importNode(doc.documentElement, true));
    doc = page;
  }
  const root = doc.documentElement;
  if (!doc.head) root.prepend(doc.createElementNS(XHTML_NAMESPACE, "head"));
  // The policy leaves embedded pages empty, and an empty frame would only swallow clicks and swipes.
  for (const element of doc.querySelectorAll(
    'script, iframe, embed, meta[http-equiv="refresh" i]',
  )) {
    element.remove();
  }
  // The policy covers only what follows it, so clear what a page can run before it.
  for (const node of [...doc.childNodes]) {
    if (node.nodeType === Node.PROCESSING_INSTRUCTION_NODE && /xsl/i.test(node.data)) node.remove();
  }
  for (const element of [root, doc.head]) {
    for (const { name } of [...element.attributes]) {
      if (/^on/i.test(name)) element.removeAttribute(name);
    }
  }
  const policy = doc.createElementNS(XHTML_NAMESPACE, "meta");
  policy.setAttribute("http-equiv", "Content-Security-Policy");
  policy.setAttribute("content", PAGE_POLICY);
  doc.head.prepend(policy);
  return {
    data: new XMLSerializer().serializeToString(doc),
    type: type === SVG ? XHTML : type,
  };
}

// EPUB pages are the publisher's own HTML. FB2 pages need no lock: foliate-js builds them from the
// few elements the format has.
function lockBook(book) {
  book.transformTarget?.addEventListener("load", ({ detail }) => {
    if (detail.isScript) detail.allow = false;
  });
  book.transformTarget?.addEventListener("data", ({ detail }) => {
    const { name, type } = detail;
    if (![XHTML, "text/html", SVG].includes(type)) {
      // A missing picture or font leaves its place empty instead of failing the page.
      detail.data = Promise.resolve(detail.data).catch(() => "");
      return;
    }
    const isPage = book.sections.some(({ id }) => id === name);
    const locked = Promise.resolve(detail.data).then((source) => lockPage(source, type, isPage));
    detail.data = locked.then(({ data }) => data);
    detail.type = locked.then((page) => page.type);
  });
}

// The first sheet gives way to the book's own styles and the second overrides them.
function pageStyles({ colors, dark, fontFamily, textSize }) {
  const base = `
    html {
      color-scheme: light;
      background: Canvas;
      color: CanvasText;
      font-family: ${fontFamily};
      line-height: 1.5;
    }
    h1, h2, h3, h4, h5, h6 { break-after: avoid; }`;
  let overrides = `
    html { font-size: ${textSize}% !important; }
    pre { white-space: pre-wrap !important; }
    ::highlight(site-find) { background-color: Mark; color: MarkText; }
    ::highlight(site-find-current) { background-color: Highlight; color: HighlightText; }`;
  if (colors) {
    overrides += `
    html { background: ${colors.background} !important; color: ${colors.foreground} !important; }
    body, body * { background-color: transparent !important; color: inherit !important; }
    a[href] { text-decoration: underline !important; }`;
  }
  // Formulas and diagrams are often black on a transparent background.
  if (dark) {
    overrides += `
    img, svg { background-color: Canvas !important; color: CanvasText !important; }`;
  }
  return [base, overrides];
}

function readText(doc) {
  const walker = doc.createTreeWalker(
    doc.body ?? doc.documentElement,
    NodeFilter.SHOW_TEXT | NodeFilter.SHOW_CDATA_SECTION,
    (node) =>
      node.parentElement?.closest("script, style") ?
        NodeFilter.FILTER_REJECT
      : NodeFilter.FILTER_ACCEPT,
  );
  const nodes = [];
  const ends = [];
  let text = "";
  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
    text += walker.currentNode.nodeValue;
    ends.push(text.length);
  }
  return { nodes, ends, text };
}

function findRanges(doc, pattern) {
  const { nodes, ends, text } = readText(doc);
  let first = 0;
  return Array.from(text.matchAll(pattern), ({ 0: match, index: start }) => {
    const end = start + match.length;
    while (ends[first] <= start) first += 1;
    let last = first;
    while (ends[last] < end) last += 1;
    const range = doc.createRange();
    range.setStart(nodes[first], start - (ends[first - 1] ?? 0));
    range.setEnd(nodes[last], end - (ends[last - 1] ?? 0));
    return range;
  });
}

// foliate-js turns pages with sideways swipes but holds on to every touch, so let the site's page
// scroll with vertical ones.
function passVerticalSwipes(target) {
  let start;
  let vertical;
  target.addEventListener(
    "touchstart",
    ({ touches }) => {
      start = touches.length === 1 ? touches[0] : null;
      vertical = undefined;
    },
    { capture: true, passive: true },
  );
  target.addEventListener(
    "touchmove",
    (event) => {
      if (!start) return;
      const { screenX, screenY } = event.touches[0];
      vertical ??= Math.abs(screenY - start.screenY) > Math.abs(screenX - start.screenX);
      if (vertical) event.stopImmediatePropagation();
    },
    { capture: true, passive: true },
  );
  target.addEventListener(
    "touchend",
    (event) => {
      if (vertical) event.stopImmediatePropagation();
    },
    { capture: true, passive: true },
  );
}

// Resolves after the first layout pass has given an element its size.
function laidOut(element) {
  return new Promise((resolve) => {
    const observer = new ResizeObserver(() => {
      observer.disconnect();
      resolve();
    });
    observer.observe(element);
  });
}

function nextFrame() {
  return new Promise((resolve) => {
    requestAnimationFrame(resolve);
  });
}

// The book lives until the signal aborts. foliate-js goes on turning and laying out a page that has
// left the document, which fails, so the host has to stay in the document until onClosed runs.
export async function openBook({
  bytes,
  type,
  host,
  look,
  signal,
  onProgress,
  onMatches,
  onKeydown,
  onClosed,
}) {
  try {
    await import(`${FOLIATE_ROOT}view.js`);
    signal.throwIfAborted();
  } catch (error) {
    onClosed();
    throw error;
  }
  const view = document.createElement("foliate-view");
  view.className = "site-pdf-reader-book";
  view.tabIndex = 0;
  view.setAttribute("role", "group");
  view.setAttribute("aria-label", "Book pages");
  host.append(view);

  // Pages without a font of their own take the site's text font, as far as the device has it.
  const style = { ...look, fontFamily: getComputedStyle(host).fontFamily, textSize: 100 };
  let search = null;
  let findTimer = 0;
  const texts = new Map();

  // Settles once the book is open and no page is turning. foliate-js drops a jump made while one
  // is, so jumps wait for it.
  let turning = Promise.resolve();
  const turn = (move) => {
    turning = Promise.allSettled([turning, move()]);
  };
  const jump = (move) => {
    const jumped = turning.then(() => (signal.aborted ? undefined : move()));
    turning = Promise.allSettled([jumped]);
    return jumped;
  };

  const restyle = () => view.renderer.setStyles?.(pageStyles(style));

  function turnPage(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest?.("audio, button, input, select, summary, textarea, video")) return;
    const back = event.shiftKey && event.key === " ";
    // Shift with the arrow keys extends a selection.
    if (event.shiftKey && !back) return;
    const move = {
      "ArrowLeft": () => view.goLeft(),
      "ArrowRight": () => view.goRight(),
      "PageUp": () => view.prev(),
      "PageDown": () => view.next(),
      " ": () => (back ? view.prev() : view.next()),
    }[event.key];
    if (!move) return;
    event.preventDefault();
    turn(move);
  }

  // Counts come from each section's text, so only the section on screen needs live ranges.
  function sectionText(index) {
    if (!texts.has(index)) {
      const read = async () => {
        const doc = await view.book.sections[index].createDocument?.();
        return doc ? readText(doc).text : "";
      };
      texts.set(
        index,
        read().catch(() => ""),
      );
    }
    return texts.get(index);
  }

  function locate({ counts, current }) {
    let nth = current - 1;
    const index = counts.findIndex((count) => {
      if (nth < count) return true;
      nth -= count;
      return false;
    });
    return { index, nth };
  }

  function highlightMatches() {
    const found = search?.current ? locate(search) : null;
    for (const { doc, index } of view.renderer.getContents()) {
      const { CSS, Highlight } = doc?.defaultView ?? {};
      if (!Highlight) continue;
      CSS.highlights.clear();
      if (!search) continue;
      const all = new Highlight();
      const current = new Highlight();
      current.priority = 1;
      findRanges(doc, search.pattern).forEach((range, nth) => {
        all.add(range);
        if (found?.index === index && found.nth === nth) current.add(range);
      });
      CSS.highlights.set("site-find", all);
      CSS.highlights.set("site-find-current", current);
    }
  }

  async function showMatch(run, number) {
    run.current = number;
    onMatches(run);
    const { index, nth } = locate(run);
    const anchor = (doc) => findRanges(doc, run.pattern)[nth] ?? 0;
    await jump(() => view.renderer.goTo({ index, anchor }));
    if (search === run) highlightMatches();
  }

  // The first match on or after the open page, or 0 when a section has none there.
  function matchFromHere(run, index) {
    const [open] = view.renderer.getContents();
    const before = run.counts.slice(0, index).reduce((sum, count) => sum + count, 0);
    if (!run.counts[index] || index < open.index) return 0;
    if (index > open.index) return before + 1;
    const visible = view.lastLocation?.range;
    const nth = findRanges(open.doc, run.pattern).findIndex(
      (range) => !visible || range.compareBoundaryPoints(Range.START_TO_START, visible) >= 0,
    );
    return nth < 0 ? 0 : before + nth + 1;
  }

  async function runFind(query) {
    const run = { query, pattern: findPattern(query), counts: [], total: 0, current: 0 };
    search = run;
    onMatches(run);
    highlightMatches();
    for (const index of view.book.sections.keys()) {
      const text = await sectionText(index);
      if (search !== run) return;
      run.counts[index] = [...text.matchAll(run.pattern)].length;
      run.total += run.counts[index];
      const number = run.current ? 0 : matchFromHere(run, index);
      if (number) await showMatch(run, number);
      if (search !== run) return;
      onMatches(run);
    }
    run.done = true;
    if (run.total && !run.current) await showMatch(run, 1);
    else onMatches(run);
  }

  const book = {
    get toc() {
      return view.book.toc ?? [];
    },
    get canZoom() {
      return !view.isFixedLayout;
    },
    focus: () => view.focus({ preventScroll: true }),
    goTo: (href) => jump(() => view.goTo(href)),
    next: () => turn(() => view.next()),
    previous: () => turn(() => view.prev()),
    zoom(step) {
      const size = TEXT_SIZES[TEXT_SIZES.indexOf(style.textSize) + step];
      if (!size) return;
      style.textSize = size;
      restyle();
    },
    setLook(next) {
      Object.assign(style, next);
      restyle();
    },
    find(query) {
      clearTimeout(findTimer);
      findTimer = setTimeout(() => runFind(query), FIND_DELAY);
    },
    // Enter before the search has started runs it at once; after that it steps through matches.
    findAgain(query, previous) {
      if (search?.query !== query) {
        clearTimeout(findTimer);
        runFind(query);
      } else if (search.total) {
        const { current, total } = search;
        showMatch(
          search,
          previous ? (((current || 1) + total - 2) % total) + 1 : (current % total) + 1,
        );
      }
    },
    endFind() {
      clearTimeout(findTimer);
      search = null;
      texts.clear();
      highlightMatches();
    },
  };

  async function close() {
    clearTimeout(findTimer);
    search = null;
    for (let last; last !== turning;) {
      last = turning;
      await last;
    }
    const pages = view.renderer?.getContents() ?? [];
    await Promise.all(pages.map(({ doc }) => doc?.fonts.ready));
    await nextFrame();
    await nextFrame();
    try {
      view.close();
    } catch {
      // foliate-js can't close a book that never showed a page; removing it is enough.
    }
    view.book?.destroy?.();
    view.remove();
    onClosed();
  }

  view.addEventListener("keydown", turnPage);
  passVerticalSwipes(view);
  view.addEventListener("relocate", ({ detail }) => {
    onProgress(detail.fraction ?? 0);
  });
  view.addEventListener("load", ({ detail: { doc } }) => {
    doc.addEventListener("keydown", turnPage);
    doc.addEventListener("keydown", onKeydown);
    passVerticalSwipes(doc.defaultView);
    doc.defaultView.frameElement?.setAttribute("title", "Book page");
    if (search) highlightMatches();
  });
  view.addEventListener("external-link", (event) => {
    event.preventDefault();
    const { href_: href } = event.detail;
    if (/^(https?|mailto):/i.test(href)) window.open(href, "_blank", "noopener,noreferrer");
  });

  async function open() {
    await view.open(new File([bytes], `book.${type}`));
    signal.throwIfAborted();
    lockBook(view.book);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      view.renderer.setAttribute("animated", "");
    }
    view.renderer.setAttribute("margin", "24px");
    restyle();
    // foliate-js lays pages out again when its size changes, which fails while a page is loading.
    await laidOut(view);
    await view.init({});
  }

  const opening = open();
  turning = Promise.allSettled([opening]);
  try {
    await opening;
    signal.throwIfAborted();
  } catch (error) {
    close();
    throw error;
  }
  signal.addEventListener("abort", close, { once: true });
  return book;
}
