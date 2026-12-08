# VIRRS — Single-Pass UAV Mapping

A compact public showcase for the VIRRS research prototype: single-pass UAV video reconstruction, spatial evaluation and operationally relevant 3D outputs.

## GitHub Pages

The site is served directly from `docs/` on the `master` branch. No build step is required.

Configure GitHub Pages with **Deploy from a branch → master → /docs**.

Project URL: https://sinxcosx07.github.io/recon.bench-site/

## Site structure

The page is intentionally limited to five top-level sections:

1. **Hero** — concise system proposition and current maturity.
2. **Problem + product** — the single-pass operational constraint and VIRRS intent.
3. **Input → outputs** — three compact panels for source video, 3D scene and DSM.
4. **System + evaluator** — processing pipeline, sample 3D viewer and evaluation protocol.
5. **Use + limits** — defence-relevant and dual-use applications alongside explicit failure conditions.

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

- `docs/index.html` — five-section project narrative and sample viewer shell.
- `docs/css/style.css` — responsive dark field-engineering design system.
- `docs/js/main.js` — sample dataset / method selection and viewer states.
- `docs/js/viewer.js` — Three.js PLY / GLB viewer.
- `docs/assets/pointclouds/` — retained sample geometry.
- `docs/assets/images/grid/` — retained method preview images (where present).

## Related work

- Reconstruction experiments: https://github.com/sinxcosx07/3D-reconstruction
- Observability research: https://github.com/sinxcosx07/single-pass-obs
- Primary estimator: https://github.com/GREAT-WHU/MASt3R-Fusion

No DRDO / NTRO affiliation, partnership or endorsement is implied.
