# Dependency maintenance

## Version authorities

| Source                                                                     | Owns                                                          |
| -------------------------------------------------------------------------- | ------------------------------------------------------------- |
| [.infra/versions.env](../.infra/versions.env)                              | Node, npm, Hugo, Sass, uv, Node installer, Playwright browser |
| [package.json](../package.json), [package-lock.json](../package-lock.json) | JavaScript packages and resolved dependency tree              |
| [uv.lock](../uv.lock)                                                      | Migration Python dependencies                                 |
| `themes/hextra/` submodule                                                 | Pinned theme commit                                           |
| `vendor/foliate-js/` submodule                                             | Pinned commit of the EPUB and FB2 renderer                    |
| [config/_default/params.toml](../config/_default/params.toml)              | Mermaid, fetched from jsDelivr at build time                  |
| [.github/workflows/](../.github/workflows/)                                | Actions and source-map CLI versions                           |
| [scripts/upload-pdfs.sh](../scripts/upload-pdfs.sh)                        | rclone image that uploads PDFs to R2                          |

## Local compatibility decisions

- KaTeX styles/fonts are pinned to the version matching Hugo's embedded math renderer; serve both locally and verify real formula rendering after updates.
- Mermaid is pinned by `mermaid.base` in `config/_default/params.toml`, because the theme otherwise fetches `@latest` on every build. After changing the version, open pages with diagrams and check that they draw in Light and Dark.
- `pdfjs-dist` is pinned exactly. Hugo mounts its library, worker, viewer components, CMaps, standard fonts, WASM decoders and ICC profiles under `/vendor/pdfjs/`, and the PDF reader imports them at runtime. After updating, open a PDF in the reader and check rendering, text selection and zoom.
- The `vendor/foliate-js/` submodule pins a commit, because the project makes no releases and the npm package of that name is someone else's old copy. Hugo mounts the modules the reader needs under `/vendor/foliate-js/`; its PDF, comic, dictionary and speech modules stay out. Upstream calls the API unstable, so after updating compare `view.js`, `paginator.js` and the `load` and `data` events in `epub.js` with `assets/js/pdf-reader/book.mjs`, run `task quality:test:navigation`, and open an EPUB and an FB2 book.
- The Node container installs `libatomic1` for the selected Linux runtime.
- `PLAYWRIGHT_VERSION` must equal the `playwright-core` pin in `package.json`, so the image's Chromium matches the browser revision the tests expect.
- Keep the theme cycling and outline controller overrides and review local head/sidebar adapters against the pinned theme when upgrading.
- Commit manifests with their lockfiles; toolchain changes also require an image rebuild.

Use the [runbook](runbook.md#upgrades) for upgrade/build/browser commands and [infra.md](infra.md) for the supported Docker/CI environment. Release history and previous versions remain in Git history and upstream release notes.
