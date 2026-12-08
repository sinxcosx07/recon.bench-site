# VIRRS — Single-Pass UAV Mapping

A compact public showcase for the VIRRS research prototype: single-pass UAV video reconstruction, spatial evaluation and operationally relevant 3D outputs.

## GitHub Pages

The site is served directly from `docs/` on the `master` branch. No build step is required.

Configure GitHub Pages with **Deploy from a branch → master → /docs**.

Project URL: https://sinxcosx07.github.io/recon.bench-site/

## Site structure

A single static page, intentionally limited to five sections and styled after the light, academic project-page convention (centred title, link pills, labelled media row, compact sections):

1. **Hero** — concise system proposition, links and current maturity.
2. **Problem and product** — the single-pass operational constraint and the VIRRS product intent.
3. **Input → 3D → DSM** — three labelled panels: source video, 3D output, surface product.
4. **Pipeline and evaluator** — five-stage processing path, interactive sample 3D viewer and the evaluation protocol.
5. **Applications and failure cases** — defence-relevant and dual-use application classes alongside explicit failure conditions.

## Technical position

- **Primary reconstruction engine:** MASt3R-Fusion is the intended engine for the VIRRS workflow.
- **Spatial context:** video timestamps, camera intrinsics, GNSS and IMU; PPK correction is treated as an external preprocessing step.
- **Geometry efficiency:** voxel downsampling and hierarchical octree levels-of-detail are proposed for downstream point-cloud storage, processing and transfer. They do not remove the neural reconstruction model's inference-memory requirements.
- **Evaluation:** absolute coordinate accuracy, relative surface quality, completeness and compute cost must be reported separately with declared reference data and coordinate conventions.

## Evidence and maturity

The input-video illustration and DSM surface are **schematic**. The interactive 3D viewer reuses point-cloud / GLB samples from earlier multi-method reconstruction experiments. Those assets demonstrate a browser inspection workflow; they are not presented as georeferenced or survey-validated VIRRS field outputs.

The `single-pass-obs` repository is a research scaffold for trajectory observability, GNSS disturbance modelling and DSM evaluation. A complete MASt3R-Fusion adapter, end-to-end single-pass dataset-to-DSM integration, independent field validation and embedded-GPU benchmark are not claimed as complete on this website.

The site is static. It does not upload or process UAV data in the browser. Field deployment, offline packaging and onboard inference remain separate engineering milestones.

## Repository map

- `docs/index.html` — the five-section page and viewer shell.
- `docs/css/style.css` — responsive light theme.
- `docs/js/main.js` — dataset / method selection, lazy viewer start and viewer states. The Three.js viewer is imported dynamically, so the page remains usable if the CDN is unreachable.
- `docs/js/viewer.js` — Three.js PLY / GLB viewer (stale-load protection included).
- `docs/assets/pointclouds/` — retained sample geometry (largest file ≈ 42 MB).
- `docs/assets/images/grid/` — retained method preview images.

Three.js 0.160.0 is loaded from unpkg via an import map; the viewer therefore needs internet access. Fonts load from Google Fonts with system fallbacks.

## Related work

- Reconstruction experiments: https://github.com/sinxcosx07/3D-reconstruction
- Observability research: https://github.com/sinxcosx07/single-pass-obs
- Primary estimator: https://github.com/GREAT-WHU/MASt3R-Fusion

No DRDO / NTRO affiliation, partnership or endorsement is implied.
