# fareselkhoury.github.io

Source code of my personal website: <https://fareselkhoury.github.io>.

I am a Ph.D. student in machine learning at Inria (THOTH team), working on bilevel optimization, learning theory, and causality.

## Structure

| Path | Content |
| --- | --- |
| `_pages/` | Top-level pages (about, publications, projects, talks, CV) |
| `_bibliography/papers.bib` | Publications |
| `_projects/` | Project pages |
| `_news/` | News items shown on the home page |
| `_data/cv.yml` | CV content |
| `_data/talks.yml` | Talks and presentations |
| `_sass/_custom.scss` | Site styling |

## Local preview

Requires Ruby (3.x) and Node.js.

```bash
bundle install
bundle exec jekyll serve
```

Then open <http://localhost:4000>.

## Deployment

Pushing to `main` builds the site with GitHub Actions (`.github/workflows/deploy.yml`) and publishes it to the `gh-pages` branch.

## License

The site's code is released under the MIT License (see `LICENSE`). It was originally derived from the open-source Jekyll theme *al-folio*. The content (text, publications, images) is © Fares El Khoury.
