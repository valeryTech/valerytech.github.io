from __future__ import annotations

import unittest
from pathlib import Path

from scripts.migrate.attachments import MAX_DOCUMENT_BYTES
from scripts.migrate.conversion import (
    RenderContext,
    anchor_block_ids,
    callout_presentation,
    convert_document,
    normalize_math_delimiters,
    strip_tracking_parameters,
)
from scripts.migrate.parser import parse_document
from scripts.migrate.paths import build_pdf_output_rel
from scripts.migrate.pdf_lock import KEY_SETTING, LOCK_FILE, MAGIC, PASSWORD_SETTING, load_pdf_lock
from scripts.migrate.planning import MigrationFailed
from tests.migrate.support import FIXTURE_ROOT, make_run, make_workspace


class ConversionTests(unittest.TestCase):
    def setUp(self) -> None:
        self.workspace = make_workspace()
        self.run = make_run(self.workspace)

    def tearDown(self) -> None:
        self.workspace.cleanup()

    def test_conversion_rewrites_links_and_preserves_code(self) -> None:
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        document = parse_document(note.source_path.read_text(encoding="utf-8"))
        rendered = convert_document(
            document,
            RenderContext(
                note=note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=self.workspace.work_root / "content",
            ),
            self.run.config.frontmatter_defaults,
        )
        body = "\n\n".join(rendered.body_parts)
        self.assertIn('[Caching]({{< ref "system-design/topics/caching" >}})', body)
        self.assertIn('[Caching Doc]({{< ref "system-design/topics/caching" >}})', body)
        self.assertIn("```md\n> [!note] Example\n> Keep this literal inside the code block.", body)
        self.assertIn(r"Inline math: \(x = y + 1\).", body)
        self.assertIn(r"\[f(x) = x^2\]", body)
        self.assertIn(r"tracking \(R_0\)", body)
        self.assertIn("Price stays literal at $10 a month.", body)
        self.assertIn(r"Escaped prices stay literal at \$10 and \$20.", body)
        self.assertIn(
            r"Shell code uses `$HOME` and `$PATH`; model math uses \(R_D\).",
            body,
        )
        self.assertIn(
            "\\[\n"
            "\\begin{aligned}\n"
            "a &= b \\\\\n"
            "c &= d\n"
            "\\end{aligned}\n"
            "\\]",
            body,
        )
        self.assertIn("Inline math stays literal here: $not_converted$.", body)
        self.assertIn("$$\nblock_math_stays_literal\n$$", body)

    def test_conversion_rewrites_absolute_markdown_note_links(self) -> None:
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        caching_note = next(
            candidate for candidate in self.run.plan.notes if candidate.target_ref == "system-design/topics/caching"
        )
        document = parse_document(
            (
                "# Absolute Links\n\n"
                f"[Caching Absolute]({caching_note.source_path.as_posix()})\n\n"
                f"[Caching Section]({caching_note.source_path.as_posix()}#Hot Path)"
            )
        )
        rendered = convert_document(
            document,
            RenderContext(
                note=note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=self.workspace.work_root / "content",
            ),
            self.run.config.frontmatter_defaults,
        )

        body = "\n\n".join(rendered.body_parts)
        self.assertIn('[Caching Absolute]({{< ref "system-design/topics/caching" >}})', body)
        self.assertIn(
            '[Caching Section]({{< ref "system-design/topics/caching" >}}#hot-path)',
            body,
        )

    def test_conversion_rewrites_parent_relative_markdown_note_links(self) -> None:
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        document = parse_document("[Elements](../elements/elements.md)")
        rendered = convert_document(
            document,
            RenderContext(
                note=note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=self.workspace.work_root / "content",
            ),
            self.run.config.frontmatter_defaults,
        )

        body = "\n\n".join(rendered.body_parts)
        self.assertEqual(body, '[Elements]({{< ref "system-design/elements/elements" >}})')

    def test_conversion_rewrites_markdown_note_links_with_parentheses(self) -> None:
        source = self.workspace.source_root / "system-design/topics/input(GTD)/note.md"
        source.parent.mkdir(parents=True)
        source.write_text("# Note\n", encoding="utf-8")
        run = make_run(self.workspace)
        note = next(note for note in run.plan.notes if note.target_ref == "system-design/topics/api")
        for target in (
            "input(GTD)/note.md",
            f"<{source.as_posix()}>",
            f'<{source.as_posix()}> "Reading note"',
        ):
            with self.subTest(target=target):
                rendered = convert_document(
                    parse_document(f"[Reading]({target})"),
                    RenderContext(
                        note=note,
                        note_index=run.note_index,
                        attachment_resolver=run.attachment_resolver,
                        report=run.report,
                        staging_root=self.workspace.work_root / "content",
                    ),
                    run.config.frontmatter_defaults,
                )
                self.assertEqual(
                    "\n\n".join(rendered.body_parts),
                    '[Reading]({{< ref "system-design/topics/input-gtd/note" >}})',
                )

    def test_conversion_does_not_copy_unpublished_markdown_notes_as_attachments(self) -> None:
        unpublished = self.workspace.source_root / "private/hidden.md"
        unpublished.parent.mkdir(parents=True)
        unpublished.write_text("# Hidden\n", encoding="utf-8")
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        document = parse_document(
            "[Hidden](private/hidden.md)\n\n[[private/hidden.md]]"
        )
        rendered = convert_document(
            document,
            RenderContext(
                note=note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=self.workspace.work_root / "content",
            ),
            self.run.config.frontmatter_defaults,
        )

        body = "\n\n".join(rendered.body_parts)
        self.assertEqual(body, "Hidden\n\n[[private/hidden.md]]")
        self.assertFalse((self.workspace.work_root / "content").exists())
        self.assertTrue(any(item.code == "unresolved-link" for item in self.run.report.warnings))

    def test_conversion_strips_duplicate_title_heading_and_reports_unresolved_links(self) -> None:
        title_note = next(
            note
            for note in self.run.plan.notes
            if note.target_ref == "system-design/integrated-test-pages/explicit-title-override"
        )
        title_doc = parse_document(title_note.source_path.read_text(encoding="utf-8"))
        title_rendered = convert_document(
            title_doc,
            RenderContext(
                note=title_note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=self.workspace.work_root / "content",
            ),
            self.run.config.frontmatter_defaults,
        )
        self.assertNotIn("# Explicit Title Override", "\n\n".join(title_rendered.body_parts))

        unresolved_note = next(
            note
            for note in self.run.plan.notes
            if note.target_ref == "system-design/integrated-test-pages/unresolved-links"
        )
        unresolved_doc = parse_document(unresolved_note.source_path.read_text(encoding="utf-8"))
        unresolved_rendered = convert_document(
            unresolved_doc,
            RenderContext(
                note=unresolved_note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=self.workspace.work_root / "content",
            ),
            self.run.config.frontmatter_defaults,
        )
        body = "\n\n".join(unresolved_rendered.body_parts)
        self.assertIn("[[missing-note]]", body)
        self.assertTrue(any(item.code == "unresolved-link" for item in self.run.report.warnings))

    def test_conversion_drops_unresolved_local_markdown_note_links_to_plain_text(self) -> None:
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        document = parse_document("[Missing Doc](missing-note.md)")
        rendered = convert_document(
            document,
            RenderContext(
                note=note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=self.workspace.work_root / "content",
            ),
            self.run.config.frontmatter_defaults,
        )

        body = "\n\n".join(rendered.body_parts)
        self.assertEqual(body, "Missing Doc")
        self.assertTrue(any(item.code == "unresolved-link" for item in self.run.report.warnings))

    def test_conversion_drops_missing_local_attachment_links_to_plain_text(self) -> None:
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        rendered = convert_document(
            parse_document("[Missing data](missing.json) and [Missing PDF](</missing/paper (1).pdf>)"),
            RenderContext(
                note=note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=self.workspace.work_root / "content",
            ),
            self.run.config.frontmatter_defaults,
        )

        self.assertEqual("\n\n".join(rendered.body_parts), "Missing data and Missing PDF")
        self.assertEqual(len(self.run.report.warnings), 2)

    def test_conversion_shows_labels_of_unpublished_wiki_links(self) -> None:
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        rendered = convert_document(
            parse_document("See [[drafts/private-note|the draft]] and [[2]]."),
            RenderContext(
                note=note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=self.workspace.work_root / "content",
            ),
            self.run.config.frontmatter_defaults,
        )

        self.assertEqual("\n\n".join(rendered.body_parts), "See the draft and [[2]].")

    def test_conversion_stores_each_linked_pdf_once_in_its_sources_folder(self) -> None:
        papers = self.workspace.source_root / "sources" / "papers"
        papers.mkdir(parents=True)
        (papers / "Smith 2025 Paper.pdf").write_bytes(b"%PDF-1.7\n")
        (self.workspace.root / LOCK_FILE).write_text(
            f"{KEY_SETTING}={'ab' * 32}\n{PASSWORD_SETTING}=x{{minute}}\n",
            encoding="utf-8",
        )
        staging_root = self.workspace.work_root / "content"
        bodies = []
        for target_ref in (
            "system-design/topics/api",
            "system-design/topics/caching",
            "system-design/integrated-test-pages/migration-smoke",
        ):
            note = next(note for note in self.run.plan.notes if note.target_ref == target_ref)
            rendered = convert_document(
                parse_document("Read [[sources/papers/Smith 2025 Paper.pdf|Smith 2025]]."),
                RenderContext(
                    note=note,
                    note_index=self.run.note_index,
                    attachment_resolver=self.run.attachment_resolver,
                    report=self.run.report,
                    staging_root=staging_root,
                ),
                self.run.config.frontmatter_defaults,
            )
            bodies.append("\n\n".join(rendered.body_parts))

        output = self.pdf_output(b"%PDF-1.7\n")
        link = f"Read [Smith 2025](/{output})."
        self.assertEqual(bodies, [link, link, link])
        self.assertRegex(output, r"^sources/[0-9a-f]{32}\.bin$")
        stored = [path for path in staging_root.rglob("*") if path.is_file() and "sources" in path.parts]
        self.assertEqual([path.relative_to(staging_root).as_posix() for path in stored], [output])
        self.assertTrue(stored[0].read_bytes().startswith(MAGIC))
        self.assertNotIn(b"%PDF", stored[0].read_bytes())
        self.assertEqual(self.run.report.warnings, [])

    def test_pdfs_linked_by_file_name_are_found_anywhere_in_the_vault(self) -> None:
        sources = self.workspace.source_root / "sources"
        for folder in ("papers", "books/one", "books/two"):
            (sources / folder).mkdir(parents=True)
        smith, one = b"%PDF-1.7\nsmith\n", b"%PDF-1.7\none\n"
        (sources / "papers" / "Smith 2025 Paper.pdf").write_bytes(smith)
        (sources / "books" / "one" / "book.pdf").write_bytes(one)
        (sources / "books" / "two" / "book.pdf").write_bytes(b"%PDF-1.7\ntwo\n")
        (self.workspace.root / LOCK_FILE).write_text(
            f"{KEY_SETTING}={'ab' * 32}\n{PASSWORD_SETTING}=x{{minute}}\n",
            encoding="utf-8",
        )
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        # The second link is written as it is inside a table.
        rendered = convert_document(
            parse_document("Read [[Smith 2025 Paper.pdf|Smith]], [[one/book.pdf\\|one]] and [[book.pdf|either]]."),
            RenderContext(
                note=note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=self.workspace.work_root / "content",
            ),
            self.run.config.frontmatter_defaults,
        )

        self.assertEqual(
            "\n\n".join(rendered.body_parts),
            f"Read [Smith](/{self.pdf_output(smith)}), [one](/{self.pdf_output(one)}) and either.",
        )
        self.assertIn("ambiguous-document", [item.code for item in self.run.report.warnings])

    def test_ebooks_are_stored_like_pdfs(self) -> None:
        books = self.workspace.source_root / "sources" / "books"
        books.mkdir(parents=True)
        contents = {
            "Smith 2025.epub": b"PK\x03\x04epub",
            "smith-2025.fb2": b"<FictionBook/>",
            "smith-2025.fb2.zip": b"PK\x03\x04fb2",
            "smith-2025.fbz": b"PK\x03\x04fbz",
        }
        for name, data in contents.items():
            (books / name).write_bytes(data)
        # The same name with another extension is another book.
        (books / "Smith 2025.pdf").write_bytes(b"%PDF-1.7\n")
        (books / "data.zip").write_bytes(b"PK\x03\x04data")
        self.write_lock()
        staging_root = self.workspace.work_root / "content"
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        rendered = convert_document(
            parse_document(
                " ".join(f"[[{name}|Smith]]" for name in contents) + " [[sources/books/data.zip|Data]]"
            ),
            RenderContext(
                note=note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=staging_root,
            ),
            self.run.config.frontmatter_defaults,
        )

        outputs = [self.pdf_output(data) for data in contents.values()]
        body = "\n\n".join(rendered.body_parts)
        self.assertTrue(body.startswith(" ".join(f"[Smith](/{output})" for output in outputs)), body)
        # Other archives stay plain attachments of the note.
        self.assertTrue(body.endswith("data.zip)"), body)
        stored = sorted((staging_root / "sources").iterdir())
        self.assertEqual([path.relative_to(staging_root).as_posix() for path in stored], sorted(outputs))
        for path in stored:
            self.assertTrue(path.read_bytes().startswith(MAGIC))
        self.assertEqual(self.run.report.warnings, [])

    def test_links_lose_tracking_parameters_only(self) -> None:
        self.assertEqual(
            strip_tracking_parameters(
                "[A](https://a.org/p?utm_source=chatgpt.com), "
                "[B](https://a.org/q?id=3&utm_source=chatgpt.com#part), "
                "see https://a.org/r?utm_source=chatgpt.com. Also https://a.org/s?id=1&x=%2F."
            ),
            "[A](https://a.org/p), [B](https://a.org/q?id=3#part), "
            "see https://a.org/r. Also https://a.org/s?id=1&x=%2F.",
        )

    def test_one_pdf_in_two_vault_folders_is_stored_once_under_an_opaque_name(self) -> None:
        for folder in ("sources/papers", "system-design/topics"):
            (self.workspace.source_root / folder).mkdir(parents=True, exist_ok=True)
            (self.workspace.source_root / folder / "Big Diagram.pdf").write_bytes(b"%PDF-1.7\ndiagram\n")
        self.write_lock()
        staging_root = self.workspace.work_root / "content"
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        rendered = convert_document(
            parse_document("See [[sources/papers/Big Diagram.pdf|A]] and [[system-design/topics/Big Diagram.pdf|B]]."),
            RenderContext(
                note=note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=staging_root,
            ),
            self.run.config.frontmatter_defaults,
        )

        output = self.pdf_output(b"%PDF-1.7\ndiagram\n")
        self.assertEqual("\n\n".join(rendered.body_parts), f"See [A](/{output}) and [B](/{output}).")
        self.assertNotIn("diagram", output.lower())
        self.assertEqual(build_pdf_output_rel("ab" * 16), Path(f"sources/{'ab' * 16}.bin"))
        self.assertEqual(
            [path.relative_to(staging_root).as_posix() for path in (staging_root / "sources").iterdir()],
            [output],
        )

    def write_lock(self) -> None:
        (self.workspace.root / LOCK_FILE).write_text(
            f"{KEY_SETTING}={'ab' * 32}\n{PASSWORD_SETTING}=x{{minute}}\n",
            encoding="utf-8",
        )

    def pdf_output(self, pdf: bytes) -> str:
        """The content path the import gives a PDF with these bytes."""
        return build_pdf_output_rel(load_pdf_lock(self.workspace.root / LOCK_FILE).name(pdf)).as_posix()

    def test_conversion_stops_when_pdfs_cannot_be_encrypted(self) -> None:
        sources = self.workspace.source_root / "sources"
        sources.mkdir()
        (sources / "paper.pdf").write_bytes(b"%PDF-1.7\n")
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        context = RenderContext(
            note=note,
            note_index=self.run.note_index,
            attachment_resolver=self.run.attachment_resolver,
            report=self.run.report,
            staging_root=self.workspace.work_root / "content",
        )

        with self.assertRaisesRegex(MigrationFailed, LOCK_FILE):
            convert_document(
                parse_document("Read [[sources/paper.pdf|The Paper]]."),
                context,
                self.run.config.frontmatter_defaults,
            )
        self.assertEqual(list(self.workspace.work_root.rglob("*.bin")), [])

    def test_conversion_leaves_oversized_pdfs_out(self) -> None:
        books = self.workspace.source_root / "sources"
        books.mkdir()
        with (books / "book.pdf").open("wb") as book:
            book.truncate(MAX_DOCUMENT_BYTES + 1)
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        rendered = convert_document(
            parse_document("Read [[sources/book.pdf|The Book]]."),
            RenderContext(
                note=note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=self.workspace.work_root / "content",
            ),
            self.run.config.frontmatter_defaults,
        )

        self.assertEqual("\n\n".join(rendered.body_parts), "Read The Book.")
        self.assertIn("oversized-document", [item.code for item in self.run.report.warnings])

    def test_callout_kinds_map_to_shortcode_contexts(self) -> None:
        self.assertEqual(callout_presentation("Important"), ("important", "outline/alert-circle"))
        self.assertEqual(callout_presentation("advice"), ("tip", "outline/rocket"))
        self.assertEqual(callout_presentation("rule"), ("tip", "outline/rocket"))
        self.assertEqual(callout_presentation("unknown"), ("note", "outline/info-circle"))

    def test_normalize_math_delimiters_rewrites_balanced_math_and_preserves_literal_dollars(self) -> None:
        text = (
            "Inline $x^2$ and $y$.\n"
            "\n"
            "$$\n"
            "f(x) = x^2\n"
            "$$\n"
            "\n"
            "Price is $10 a month.\n"
            r"Escaped \$5 stays escaped."
        )

        normalized = normalize_math_delimiters(text)

        self.assertIn(r"Inline \(x^2\) and \(y\).", normalized)
        self.assertIn(r"\[f(x) = x^2\]", normalized)
        self.assertIn("Price is $10 a month.", normalized)
        self.assertIn(r"Escaped \$5 stays escaped.", normalized)

    def test_normalize_math_delimiters_trims_blank_lines_inside_display_math(self) -> None:
        text = "$$\n\nD(P_\\theta(y_i \\mid x, y_{<i})) \\rightarrow y_i\n\n$$"

        normalized = normalize_math_delimiters(text)

        self.assertEqual(normalized, r"\[D(P_\theta(y_i \mid x, y_{<i})) \rightarrow y_i\]")

    def test_normalize_math_delimiters_preserves_multiline_display_layout(self) -> None:
        text = (
            "$$\n"
            "\\begin{aligned}\n"
            "a &= b \\\\\n"
            "c &= d\n"
            "\\end{aligned}\n"
            "$$"
        )

        normalized = normalize_math_delimiters(text)

        self.assertEqual(
            normalized,
            "\\[\n"
            "\\begin{aligned}\n"
            "a &= b \\\\\n"
            "c &= d\n"
            "\\end{aligned}\n"
            "\\]",
        )

    def test_normalize_math_delimiters_preserves_canonical_and_literal_delimiters(self) -> None:
        text = (
            r"Canonical inline \(x + y\) stays canonical." "\n"
            r"Canonical block \[x + y\] stays canonical." "\n"
            r"Escaped prices \$10 and \$20 stay literal." "\n"
            r"Escaped price markers \$\$ and \$\$\$ stay literal." "\n"
            "An unmatched $ delimiter stays literal."
        )

        self.assertEqual(normalize_math_delimiters(text), text)

    def test_normalize_math_delimiters_preserves_escaped_wiki_links_as_literal_brackets(self) -> None:
        text = r"Literal \[\[analysis-1\]\], math \[x^2\], and code `\[\[literal\]\]`."

        self.assertEqual(
            normalize_math_delimiters(text),
            r"Literal &#91;&#91;analysis-1&#93;&#93;, math \[x^2\], and code `\[\[literal\]\]`.",
        )

    def test_normalize_math_delimiters_preserves_dollars_in_inline_code(self) -> None:
        examples = (
            "Use `$HOME` and `$PATH`.",
            "Vim uses `$`; Haskell uses `<$>`.",
            "Inline code containing `$$` stays literal.",
        )

        for text in examples:
            with self.subTest(text=text):
                self.assertEqual(normalize_math_delimiters(text), text)

    def test_normalize_math_delimiters_preserves_arbitrary_length_and_multiline_code_spans(self) -> None:
        text = (
            "Double backticks preserve ``a `single` backtick and $HOME``.\n"
            "A multiline span: ```first line\n"
            "$HOME and $$ remain literal\n"
            "last line```."
        )

        self.assertEqual(normalize_math_delimiters(text), text)

    def test_normalize_math_delimiters_converts_math_beside_inline_code(self) -> None:
        text = "Use `$HOME`, ``the `$PATH` variable``, and model $R_D$."

        normalized = normalize_math_delimiters(text)

        self.assertEqual(
            normalized,
            r"Use `$HOME`, ``the `$PATH` variable``, and model \(R_D\).",
        )

    def test_normalize_math_delimiters_converts_display_math_beside_inline_code(self) -> None:
        text = "Inline code `$$` stays literal.\n\n$$\nf(x) = x^2\n$$"

        self.assertEqual(
            normalize_math_delimiters(text),
            "Inline code `$$` stays literal.\n\n\\[f(x) = x^2\\]",
        )

    def test_normalize_math_delimiters_does_not_pair_dollars_across_inline_code(self) -> None:
        text = "$left `literal code` right$"

        self.assertEqual(normalize_math_delimiters(text), text)

    def test_normalize_math_delimiters_treats_unmatched_backticks_as_text(self) -> None:
        text = "Inline $x ` y$ remains math."

        self.assertEqual(
            normalize_math_delimiters(text),
            r"Inline \(x ` y\) remains math.",
        )

    def test_normalize_math_delimiters_is_idempotent(self) -> None:
        text = "Inline $x + y$ and code `$HOME`.\n\n$$\nf(x) = x^2\n$$"

        normalized = normalize_math_delimiters(text)

        self.assertEqual(normalize_math_delimiters(normalized), normalized)


class BlockIdTests(unittest.TestCase):
    """Obsidian block ids become anchors, so citations such as [[#^id|Author 2025]] scroll to them."""

    def setUp(self) -> None:
        self.workspace = make_workspace()
        self.run = make_run(self.workspace)

    def tearDown(self) -> None:
        self.workspace.cleanup()

    def convert(self, text: str) -> str:
        note = next(note for note in self.run.plan.notes if note.target_ref == "system-design/topics/api")
        rendered = convert_document(
            parse_document(text),
            RenderContext(
                note=note,
                note_index=self.run.note_index,
                attachment_resolver=self.run.attachment_resolver,
                report=self.run.report,
                staging_root=self.workspace.work_root / "content",
            ),
            self.run.config.frontmatter_defaults,
        )
        return "\n\n".join(rendered.body_parts)

    def test_a_reference_list_item_starts_with_its_anchor_and_loses_the_id(self) -> None:
        text = "- Lipenkova, J. (2025). [The Art of AI Product Development](https://example.com/book). Manning. ^lipenkova-2025"

        self.assertEqual(
            anchor_block_ids(text),
            '- <span id="lipenkova-2025"></span>Lipenkova, J. (2025). '
            "[The Art of AI Product Development](https://example.com/book). Manning.",
        )

    def test_list_markers_task_boxes_and_nesting_stay_before_the_anchor(self) -> None:
        text = "1. Ordered ^first\n    - Nested ^nested\n- [ ] Task ^task\n* Star ^star  "

        self.assertEqual(
            anchor_block_ids(text),
            '1. <span id="first"></span>Ordered\n'
            '    - <span id="nested"></span>Nested\n'
            '- [ ] <span id="task"></span>Task\n'
            '* <span id="star"></span>Star',
        )

    def test_a_paragraph_anchor_goes_before_its_first_line(self) -> None:
        text = "Intro paragraph.\n\nFirst line of the claim\nand its last line. ^claim\n\n- Item\n  continues lazily ^item"

        self.assertEqual(
            anchor_block_ids(text),
            "Intro paragraph.\n\n"
            '<span id="claim"></span>First line of the claim\nand its last line.\n\n'
            '- <span id="item"></span>Item\n  continues lazily',
        )

    def test_an_id_on_its_own_line_names_the_table_or_quote_above_it(self) -> None:
        text = "| Name | Value |\n| --- | --- |\n| a | 1 |\n\n^results\n\n> Quoted\n> text\n\n^quote\n\nAfter."

        self.assertEqual(
            anchor_block_ids(text),
            '| <span id="results"></span>Name | Value |\n| --- | --- |\n| a | 1 |\n\n\n'
            '> <span id="quote"></span>Quoted\n> text\n\n\nAfter.',
        )

    def test_an_id_with_no_block_above_it_in_the_text_becomes_an_empty_block_anchor(self) -> None:
        self.assertEqual(anchor_block_ids("^after-callout\n\nNext."), '<div id="after-callout"></div>\n\nNext.')

    def test_carets_in_code_math_and_mid_line_text_stay_as_written(self) -> None:
        text = (
            "Run `git rev-list HEAD ^main\n--count` to count.\n\n"
            "$$\nP = p ^k\n\\sum_{k=1}^K\n$$\n\n"
            "\\[\nq = r ^n\n\\]\n\n"
            "Powers like 2^10 and x ^ y stay.\n\n"
            "Superscript^2"
        )

        self.assertEqual(anchor_block_ids(text), text)

    def test_ids_are_lowercased_like_the_links_that_point_at_them(self) -> None:
        self.assertEqual(anchor_block_ids("- Smith (2020). ^Smith-2020"), '- <span id="smith-2020"></span>Smith (2020).')

    def test_citations_and_references_render_with_matching_anchors(self) -> None:
        body = self.convert(
            "Claim ([[#^smith-2020|Smith 2020]]; [Doe 2021](#^doe-2021); [[caching#^ttl|TTL]]).\n"
            "\n"
            "> [!note] Source\n"
            "> - Smith (2020). Paper. ^smith-2020\n"
            "\n"
            "## References\n"
            "\n"
            "- Doe (2021). [Book](https://example.com/book). ^doe-2021\n"
            "\n"
            "```text\n"
            "literal ^kept\n"
            "```"
        )

        self.assertIn(
            "Claim ([Smith 2020](#smith-2020); [Doe 2021](#doe-2021); "
            '[TTL]({{< ref "system-design/topics/caching" >}}#ttl)).',
            body,
        )
        self.assertIn('- <span id="smith-2020"></span>Smith (2020). Paper.\n{{< /callout >}}', body)
        self.assertIn('- <span id="doe-2021"></span>Doe (2021). [Book](https://example.com/book).', body)
        self.assertIn("```text\nliteral ^kept\n```", body)
        self.assertNotIn("^smith-2020", body)
        self.assertNotIn("^doe-2021", body)


if __name__ == "__main__":
    unittest.main()
