# recon bench site

A static showcase for single-pass UAV mapping research and reconstruction observability.

## github pages

The site is served directly from the `docs/` directory on the `master` branch. No build step is required. Enable GitHub Pages with **Deploy from a branch → master → /docs**.

The site uses relative asset paths and can be hosted as a project site at:

`https://sinxcosx07.github.io/recon.bench-site/`

## contents

- `docs/index.html` — capability narrative, methodology, outputs, evaluation criteria and roadmap.
- `docs/css/style.css` — responsive dark field-engineering design system.
- `docs/js/main.js` — dataset and method selection.
- `docs/js/viewer.js` — Three.js PLY / GLB viewer.
- `docs/assets/pointclouds/` — retained example reconstruction artifacts.
- `docs/assets/images/grid/` — retained method preview images.

## evidence and maturity

The interactive sample artifacts belong to earlier multi-method reconstruction comparisons. They are not represented as georeferenced, survey-validated outputs from the single-pass UAV observability workflow.

The linked `single-pass-obs` repository is a research scaffold for geometry, sensor observability and DSM evaluation. Its documented MASt3R-Fusion adapter and complete dataset-to-DSM integration are not claimed as deployed by this static site.

This is a public, static presentation site. It does not accept uploads or run reconstruction in the browser. Processing and field deployment are separate engineering workstreams.

No DRDO / NTRO endorsement, partnership or affiliation is implied.
