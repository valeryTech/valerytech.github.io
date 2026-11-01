// Full-window view for Markdown tables (layouts/_markup/render-table.html).
//
// A table's expand button shows when the table wraps its text and the window could show it at
// least MIN_GAIN pixels wider than the article column does: on desktop with both panes open, but
// not on phones, where the view would be no wider. The button opens a modal dialog with a copy of
// the table under the nearest heading. Escape, the close button or a click outside closes it and
// returns focus to the button.
//
// Links in the copy stand in for the originals: a plain click closes the view and clicks the
// original link, so in-page anchors, the PDF reader and analytics see the table on the page.

const MIN_GAIN = 64;
// The dialog's margin and padding on each side (components.css), which the table can't use.
const VIEWER_CHROME = { wide: 2 * (24 + 24), narrow: 2 * (12 + 16) };
const NARROW = "(width < 40rem)";

export function initTableViewer() {
  const template = document.getElementById("site-table-viewer-template");
  if (
    !template ||
    typeof HTMLDialogElement === "undefined" ||
    typeof HTMLDialogElement.prototype.showModal !== "function"
  )
    return;
  const tables = [...document.querySelectorAll(".site-table")].flatMap((wrap) => {
    const button = wrap.querySelector(":scope > [data-table-expand]");
    const scroller = wrap.querySelector(":scope > .site-table-scroll");
    const table = scroller?.querySelector(":scope > table");
    return button && table ? [{ wrap, button, scroller, table }] : [];
  });
  if (!tables.length) return;

  let dialog;
  let body;
  let title;
  let source;
  let returnFocus = true;
  let outsidePointer = false;
  let frame = 0;

  // Batched so the page lays out twice for all tables: once at their natural width, once back.
  function measure() {
    frame = 0;
    const narrow = matchMedia(NARROW).matches;
    const room =
      document.documentElement.clientWidth - (narrow ? VIEWER_CHROME.narrow : VIEWER_CHROME.wide);
    const states = tables.map((entry) => ({ entry, current: entry.scroller.clientWidth }));
    for (const { entry } of states) entry.table.style.width = "max-content";
    for (const state of states) state.natural = state.entry.table.getBoundingClientRect().width;
    for (const { entry } of states) entry.table.style.removeProperty("width");
    for (const { entry, current, natural } of states) {
      entry.button.hidden = !(current > 0 && Math.min(natural, room) - current >= MIN_GAIN);
    }
  }

  function schedule() {
    frame ||= requestAnimationFrame(measure);
  }

  const observer = new ResizeObserver(schedule);
  for (const parent of new Set(tables.map(({ wrap }) => wrap.parentElement)))
    observer.observe(parent);
  window.addEventListener("resize", schedule);
  document.addEventListener("site:font-change", schedule);
  document.fonts?.ready?.then(schedule);
  schedule();

  function outside(event) {
    const box = dialog.getBoundingClientRect();
    return (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    );
  }

  function create() {
    document.body.append(template.content.cloneNode(true));
    dialog = document.body.lastElementChild;
    body = dialog.querySelector(".site-table-viewer-body");
    title = dialog.querySelector(".site-table-viewer-title");
    dialog
      .querySelector("[data-table-viewer-close]")
      .addEventListener("click", () => dialog.close());
    // Escape closes this dialog before any background menu.
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape") event.stopPropagation();
    });
    dialog.addEventListener("pointerdown", (event) => {
      outsidePointer = event.target === dialog && outside(event);
    });
    dialog.addEventListener("click", (event) => {
      if (outsidePointer && event.target === dialog && outside(event)) dialog.close();
      outsidePointer = false;
    });
    dialog.addEventListener("close", () => {
      document.documentElement.classList.remove("site-table-viewer-open");
      body.replaceChildren();
      if (returnFocus && source?.button.getClientRects().length) {
        source.button.focus({ preventScroll: true });
      }
      source = undefined;
      returnFocus = true;
    });
    // Window capture runs before the PDF reader's and analytics' document listeners.
    window.addEventListener(
      "click",
      (event) => {
        if (!dialog.open || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = event.target.closest?.(".site-table-viewer a[data-table-link]");
        if (!link) return;
        const original =
          source?.scroller.querySelectorAll("a[href]")[Number(link.dataset.tableLink)];
        if (!original) return;
        event.preventDefault();
        event.stopPropagation();
        returnFocus = false;
        dialog.close();
        original.focus({ preventScroll: true });
        original.click();
      },
      true,
    );
  }

  function headingFor(wrap) {
    for (let node = wrap; node && !node.matches(".content"); node = node.parentElement) {
      for (let prev = node.previousElementSibling; prev; prev = prev.previousElementSibling) {
        if (/^H[2-6]$/.test(prev.tagName)) return prev.textContent.trim();
      }
    }
    return "";
  }

  function open(entry) {
    if (!dialog) create();
    if (dialog.open) return;
    source = entry;
    const copy = entry.scroller.cloneNode(true);
    for (const element of copy.querySelectorAll("[id]")) element.removeAttribute("id");
    copy.querySelectorAll("a[href]").forEach((link, index) => {
      link.dataset.tableLink = String(index);
    });
    const label = entry.scroller.getAttribute("aria-label");
    title.textContent = headingFor(entry.wrap) || label;
    body.replaceChildren(copy);
    document.documentElement.classList.add("site-table-viewer-open");
    dialog.showModal();
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest?.("[data-table-expand]");
    const entry = button && tables.find((candidate) => candidate.button === button);
    if (entry) open(entry);
  });
}
