<div align="center">

<img src="Polaris-Blog/logo.svg" width="92" alt="Polaris Blog logo">

# Polaris Blog

**Independent, carefully researched articles in English and Persian — readable online or offline.**

[Read the publication](https://polaris-void.github.io/Polaris-Blog/) · [نسخهٔ فارسی](README.FA.md)

<img src="Polaris-Blog/PREVIEW.png" alt="Polaris Blog preview" width="100%">

<img src="Polaris-Blog/PREVIEW-COMBINED.png" alt="Polaris Blog dark and light themes" width="100%">

</div>

## About

Polaris Blog is an independent bilingual publication. Every article is written and published in both English and Persian, with the same structure, images and sources in each language. Topics span science, culture, history and technology. The reading experience is built for attention: a clean editorial layout, full right-to-left Persian typography with Vazirmatn, dark and light themes, search and category filtering, a table of contents with reading progress, and a full-screen image gallery.

## How it works

The site is a fast static publication served by GitHub Pages. The root `index.html` loads the interface from the `Polaris-Blog/` folder, and all article content is generated automatically from Markdown:

- Each article lives in its own folder under `Articles/`, with `article.en.md`, `article.fa.md`, `sources.md` and an `images/` folder.
- A GitHub Actions workflow watches the `Articles/` folder. Whenever Markdown or images are added or changed, it regenerates `Polaris-Blog/data.js` and commits it back — the new or updated article appears on the site with no other manual step.
- The same build can be run locally with `python3 Polaris-Blog/tools/build.py`.

## Adding an article

1. Create a folder under `Articles/` with an English name, for example `Articles/My-Topic/`.
2. Add `article.en.md` and `article.fa.md` (start from the templates in `Polaris-Blog/templates/`), plus `sources.md`.
3. Put images in `Articles/My-Topic/images/` with English file names and reference them from the Markdown.
4. Commit and push. The workflow builds and publishes automatically.

## Repository structure

| Path | Purpose |
|---|---|
| `index.html` | Site entry point for GitHub Pages |
| `Polaris-Blog/` | Interface: styles, scripts, generated data, logo, fonts, previews, templates and build tool |
| `Articles/` | One folder per article: bilingual Markdown, sources and images |
| `.github/workflows/` | Automatic build on every article change |

## License and image rights

Code and original text are released under the [Apache License 2.0](LICENSE). Images belong to their respective rights holders; each article's `sources.md` records the credit and license or editorial-use basis for every image, and no license is claimed where none was granted.
