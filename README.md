# site

Static GitHub Pages site for Distortion-aware brushing.

Canonical URL:

[https://distortion-aware-brushing.github.io/site/](https://distortion-aware-brushing.github.io/site/)

The site aggregates:

- project overview
- live demo link and embedded preview
- repository links
- paper metadata
- DOI, PDF, and BibTeX

## Local Preview

Run a simple static server from this directory.

```bash
cd /Users/hj/Desktop/Distortion-aware-brushing/new_dab/site
python3 -m http.server 4173
```

Then open:

[http://127.0.0.1:4173/](http://127.0.0.1:4173/)

## Deploy

GitHub Actions publishes the static files to GitHub Pages.

- repo: `distortion-aware-brushing/site`
- Pages URL: `https://distortion-aware-brushing.github.io/site/`
- workflow: `.github/workflows/deploy-pages.yml`

The workflow copies the static assets into `dist/` and uploads them as the Pages artifact.

## Linked Resources

- demo: [https://distortion-aware-brushing.github.io/demo/](https://distortion-aware-brushing.github.io/demo/)
- org repos: [https://github.com/orgs/distortion-aware-brushing/repositories](https://github.com/orgs/distortion-aware-brushing/repositories)
- paper PDF: [https://www.hyeonjeon.com/assets/pdf/jeon25tvcg3.pdf](https://www.hyeonjeon.com/assets/pdf/jeon25tvcg3.pdf)
- DOI: [https://doi.org/10.1109/TVCG.2025.3615314](https://doi.org/10.1109/TVCG.2025.3615314)
