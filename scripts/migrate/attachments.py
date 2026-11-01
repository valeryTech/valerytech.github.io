from __future__ import annotations

import os
import re
import shutil
from pathlib import Path
from urllib.parse import urljoin

from scripts.migrate.models import MigrationReport, PlannedAttachment, PlannedNote
from scripts.migrate.paths import build_attachment_output_rel, build_pdf_output_rel, source_import_root
from scripts.migrate.pdf_lock import LOCK_FILE, PdfLock, load_pdf_lock
from scripts.migrate.planning import MigrationFailed
from scripts.migrate.runtime import MigrationRoots

SOURCE_URL_RE = re.compile(r"^Source:\s*\[[^\]]+\]\(<?(https?://[^>\s)]+)>?\)", re.MULTILINE)
ROOT_HTML_URL_RE = re.compile(r"(\b(?:href|src|action)=)([\"'])(/[^\"']*)\2", re.IGNORECASE)
# The site's reader opens all of these, so they are stored the same way.
DOCUMENT_SUFFIXES = (".pdf", ".epub", ".fb2", ".fb2.zip", ".fbz")
# The reader downloads a whole file before it opens, so the largest books stay out.
MAX_DOCUMENT_BYTES = 45 * 1024 * 1024


def is_document(name: str) -> bool:
    return name.lower().endswith(DOCUMENT_SUFFIXES)


class AttachmentResolver:
    def __init__(self, roots: MigrationRoots, report: MigrationReport) -> None:
        self.roots = roots
        self.report = report
        self._attachments_written: dict[tuple[Path | None, Path], PlannedAttachment] = {}
        self._pdf_lock: PdfLock | None = None
        self._document_index: dict[str, list[Path]] | None = None
        self._document_outputs: dict[Path, Path] = {}

    def pdf_lock(self) -> PdfLock:
        # Loaded with the first document, so imports without any need no lock file.
        if self._pdf_lock is None:
            try:
                self._pdf_lock = load_pdf_lock(self.roots.repo_root / LOCK_FILE)
            except (OSError, ValueError) as exc:
                raise MigrationFailed(str(exc)) from exc
        return self._pdf_lock

    def resolve(self, current_note: PlannedNote, raw_target: str) -> tuple[Path, Path] | None:
        normalized = raw_target.replace("\\", "/").strip()
        if not normalized:
            return None

        candidates = [
            current_note.source_path.parent / normalized,
            source_import_root(self.roots, current_note.import_rule) / normalized,
            self.roots.source_root / normalized,
        ]

        for candidate in candidates:
            if candidate.exists() and candidate.is_file():
                return self._target(current_note, normalized, candidate)

        if is_document(normalized):
            # Obsidian links a document by its file name, or by the shortest path that tells it apart.
            suffix = "/" + normalized.lower()
            matches = [
                path
                for path in self._documents_by_name().get(Path(normalized).name.lower(), [])
                if path.as_posix().lower().endswith(suffix)
            ]
            if len(matches) == 1:
                return self._target(current_note, normalized, matches[0])
            if matches:
                self.report.add_warning(
                    "ambiguous-document",
                    f"{len(matches)} documents match {normalized}; link one by its folder",
                    source=current_note.source_rel_global.as_posix(),
                )
        return None

    def _target(self, current_note: PlannedNote, normalized: str, candidate: Path) -> tuple[Path, Path] | None:
        if is_document(candidate.name):
            if candidate.stat().st_size > MAX_DOCUMENT_BYTES:
                self.report.add_warning(
                    "oversized-document",
                    f"Document over {MAX_DOCUMENT_BYTES // (1024 * 1024)} MB is not copied: {normalized}",
                    source=current_note.source_rel_global.as_posix(),
                )
                return None
            return candidate, self._document_output_rel(candidate)
        return candidate, build_attachment_output_rel(current_note, candidate.name)

    def _document_output_rel(self, source_path: Path) -> Path:
        # Named from the file's contents once, however many notes link it.
        key = source_path.resolve()
        if key not in self._document_outputs:
            self._document_outputs[key] = build_pdf_output_rel(self.pdf_lock().name(source_path.read_bytes()))
        return self._document_outputs[key]

    def _documents_by_name(self) -> dict[str, list[Path]]:
        # Built on first use; hidden folders such as .obsidian and .trash are skipped.
        if self._document_index is None:
            index: dict[str, list[Path]] = {}
            for folder, dirs, files in os.walk(self.roots.source_root, followlinks=True):
                dirs[:] = sorted(name for name in dirs if not name.startswith("."))
                for name in sorted(files):
                    if is_document(name):
                        index.setdefault(name.lower(), []).append(Path(folder) / name)
            self._document_index = index
        return self._document_index

    def copy(
        self,
        staging_root: Path,
        source_path: Path,
        output_rel: Path,
        current_note: PlannedNote,
    ) -> PlannedAttachment:
        # Copies of one document in two vault folders share a name, so they are written once.
        is_doc = is_document(source_path.name)
        key = (None if is_doc else source_path.resolve(), output_rel)
        if key in self._attachments_written:
            return self._attachments_written[key]

        destination = staging_root / output_rel
        destination.parent.mkdir(parents=True, exist_ok=True)
        if is_doc:
            destination.write_bytes(self.pdf_lock().seal(source_path.read_bytes()))
        else:
            shutil.copy2(source_path, destination)
        if source_path.suffix.lower() in {".html", ".htm"}:
            source_url = SOURCE_URL_RE.search(current_note.source_path.read_text(encoding="utf-8"))
            if source_url:
                # Saved pages retain URLs relative to the original site's root.
                html = destination.read_text(encoding="utf-8")
                html = ROOT_HTML_URL_RE.sub(
                    lambda match: (
                        f"{match[1]}{match[2]}{urljoin(source_url[1], match[3])}{match[2]}"
                    ),
                    html,
                )
                destination.write_text(html, encoding="utf-8")
        planned = PlannedAttachment(source_path=source_path, output_rel=output_rel)
        self._attachments_written[key] = planned
        self.report.generated_files.append(output_rel.as_posix())
        return planned
