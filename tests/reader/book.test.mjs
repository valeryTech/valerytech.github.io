import assert from "node:assert/strict";
import { test } from "node:test";
import { bookType, findPattern } from "../../assets/js/pdf-reader/book.mjs";
import { epub, fb2, zip } from "../support/books.mjs";

test("the contents tell each book format from a PDF", () => {
  assert.equal(bookType(epub()), "epub");
  assert.equal(bookType(zip({ "META-INF/container.xml": "<container/>" })), "epub");
  assert.equal(bookType(Buffer.from(fb2())), "fb2");
  assert.equal(bookType(zip({ "Book.FB2": fb2() })), "fbz");
  assert.equal(bookType(Buffer.from("%PDF-1.7\n<FictionBookish>")), null);
  assert.equal(bookType(new Uint8Array()), null);
});

test("find matches words across line breaks and takes symbols literally", () => {
  assert.ok(findPattern(" Quick  brown ").test("the quick\n  brown fox"));
  assert.ok(findPattern("БУЛОК").test("французских булок"));
  assert.ok(findPattern("f(x) = a[0]*2 | {b}").test("so f(x) = a[0]*2 | {b} holds"));
  assert.equal(findPattern("a.c").test("abc"), false);
});
