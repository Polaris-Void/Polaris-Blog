<div align="center">

<img src="assets/logo.svg" width="96" alt="Polaris Blog logo">

# Polaris Blog

**Independent articles for curious minds — in English and Persian, online or fully offline.**

[Read online](https://polaris-void.github.io/Polaris-Blog/) · [فارسی](README.FA.md)

</div>

![Polaris Blog — dark theme](PREVIEW.png)

## About

Polaris Blog is an independent bilingual publication. Every article stands on
its own subject — science, culture, history, technology — researched against
primary or reputable sources, written to be read slowly, and published in
complete English and Persian editions. The Persian edition is a full
right-to-left reading experience in Vazirmatn, not a machine-translated mirror.

The whole archive also lives in a single self-contained `index.html`:
embedded fonts and images, zero network requests, dark and light themes,
search, category filter, sorting, article table of contents, reading
progress, font-size control, copy-link, hash deep links, and a print
stylesheet. Save the file and the publication works anywhere, offline.

## Articles

| Article | Category | Sections | Languages |
|---|---|---|---|
| Polaris — the North Star, precisely | Astronomy | 6 | English · فارسی |
| Void — the emptiest places in the universe | Cosmology | 6 | English · فارسی |
| Avatar Aang — the last airbender | Culture | 6 | English · فارسی |

Each article has an at-a-glance facts table, a central pull-quote, cited
sources, and credited images. The Avatar Aang article carries a spoiler
warning and covers the complete story.

![Polaris Blog article view](PREVIEW-ARTICLE.png)

## Dark and light

![Polaris Blog — dark and light themes](PREVIEW-COMBINED.png)

## Repository structure

| Path | What it is |
|---|---|
| `index.html` | The complete publication in one offline file |
| `articles/<slug>/article.en.md` | English article source |
| `articles/<slug>/article.fa.md` | Persian article source |
| `articles/<slug>/sources.md` | Sources and image credits |
| `articles/<slug>/images/` | Article images |
| `templates/` | Article templates (EN/FA) and the editorial standard |
| `tools/` | Build script and site template |
| `assets/logo.svg` | The Polaris Blog mark |
| `PREVIEW*.png` | Screenshots captured from the actual `index.html` |

Markdown is the source of truth: adding an article means adding one folder
with both language editions, sources, and images, then rebuilding
`index.html` with `tools/build.py`.

## Editorial standard

See `templates/EDITORIAL-STANDARD.md`. In short: every article is
independent and self-contained; facts are checked against primary or
reputable sources; contested claims are labelled as debated; numbers carry
their uncertainties; and every image is credited with its license or rights
status in `sources.md` — no license is claimed unless verified.

**Image rights note:** the Avatar Aang images are promotional artwork and
remain the property of their respective rights holders; they are used for
editorial identification and no open license is claimed for them. The same
care applies to any image whose `sources.md` carries a publication note.

## License

Code and original text are released under the
[Apache License 2.0](LICENSE). Article images belong to their respective
rights holders as documented in each `sources.md`.
