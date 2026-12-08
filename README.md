# Single-Pass UAV Mapping with Observability-Aware Spatial Evaluation

An independent research prototype exploring how **one continuous UAV video pass**, combined with camera and navigation context, can support 3D scene reconstruction and spatial evaluation.

The project focuses on more than producing a plausible 3D visualisation. It studies how flight geometry and sensor quality affect what can be reconstructed, how reliably the output can be positioned, and which regions should be treated as unobserved. The intended result is an inspectable 3D scene and, where supported, a Digital Surface Model (DSM), accompanied by explicit information about coverage, uncertainty and reference error.

**Current emphasis:** post-flight processing and evaluation. Onboard or near-real-time operation is a design objective, not a demonstrated capability.

---

## The problem

A UAV operating over inaccessible or constrained terrain may have only one safe pass, limited communications and degraded navigation. A single pass also creates difficult reconstruction conditions:

- **Weak geometric observability:** low parallax, occlusion and near-collinear camera tracks.
- **Position uncertainty:** GNSS bias or multipath, timing offsets, IMU drift and camera calibration errors.
- **Operational constraints:** limited compute, memory, power and bandwidth, including disconnected operation.

A visually convincing reconstruction is not necessarily metrically reliable. Scale, absolute position, surface shape and completeness need to be evaluated separately.

## Project approach

The intended workflow combines video, camera calibration and sensor context to produce geometry that can be inspected and evaluated.

1. **Ingest and synchronise** — decode the video and align timestamps, camera intrinsics, GNSS and IMU measurements. PPK-corrected positions are imported from external preprocessing; PPK correction is not computed by this site.
2. **Curate frames** — reject blurred or redundant frames, retain informative parallax and mask transient objects.
3. **Reconstruct** — use **MASt3R-Fusion as the intended primary reconstruction engine**, with sensor priors for scale and consistency.
4. **Optimise the payload** — use voxel downsampling and octree levels-of-detail (LOD) to reduce downstream storage and transfer costs. These techniques do not remove the neural reconstruction model's inference-memory requirements.
5. **Validate and export** — evaluate checkpoint error, coverage and surface quality; generate a DSM where supported and retain provenance metadata.

The central research concern is observability-aware quality assessment: outputs should distinguish measured regions from areas that were not adequately observed, rather than presenting unsupported interpolation as measured geometry.

## What the project page contains

The [project website](https://sinxcosx07.github.io/recon.bench-site/) presents the work in four content sections, following a short project introduction:

1. **Problem and Product** — the single-pass operating constraint and the proposed video-to-3D mapping and quality-assessment workflow.
2. **Input → 3D → DSM** — three aligned media areas reserved for the source video, reconstructed 3D output and DSM. These panels are currently placeholders for project assets.
3. **Pipeline and Evaluator** — the five-stage workflow, an interactive sample-geometry viewer and the evaluation metrics.
4. **Applications** — potential terrain, site-documentation, GNSS-degraded and dual-use applications, followed by explicit failure cases.

## Interactive 3D viewer

The evaluator section includes a browser-based viewer for sample geometry. It supports three sample datasets:

- Video sequence
- Mip-NeRF
- Temples

The available reconstruction methods are:

- SuperPoint + SuperGlue
- DISK
- LoFTR
- ALIKED
- MASt3R
- VGGT

The viewer loads PLY point clouds and GLB models and provides orbit, pan and zoom controls with a reset-view action. Sample geometry is loaded when the viewer approaches the viewport.

**Important:** these are retained samples from earlier multi-method reconstruction experiments. They demonstrate the browser inspection workflow only. Their scale, coordinates and survey accuracy are not established; they should not be interpreted as georeferenced or survey-validated outputs from the intended single-pass workflow.

## Evaluation

The page keeps distinct aspects of spatial quality separate:

| Evaluation area | Reported measures | Reference or declaration |
|---|---|---|
| Position | Horizontal and vertical RMSE (m) | Independent checkpoints excluded from the solution |
| Surface | Bias, RMSE and NMAD | Reference DSM, compatible datum and stated alignment rule |
| Completeness | Coverage and F-score at tolerance τ | Declared tolerance and visibility mask |
| Edge budget | Runtime, peak VRAM/RAM and retained points | Named device and configuration |

Absolute accuracy and surface-shape quality should not be collapsed into one score. Metrics are meaningful only when their reference data, coordinate system, datum and tolerances are stated.

## Scope and limitations

This repository currently provides a static research project page and a sample-geometry viewer. It does not provide a browser-based UAV processing service: UAV footage is not uploaded to or processed by the site.

The project description distinguishes the intended processing workflow from what the website demonstrates. In particular:

- MASt3R-Fusion is identified as the intended primary reconstruction engine.
- PPK correction is an external preprocessing step; corrected positions are imported.
- The Input → 3D → DSM panels are placeholders.
- The viewer's sample assets are not georeferenced or survey-validated.
- Near-real-time or onboard processing is a design objective, not a demonstrated capability.

Application areas shown on the page are potential use cases, not claims of field deployment, operational validation or endorsement. No DRDO or NTRO affiliation, partnership or endorsement is implied.

## Repository structure

```text
.
├── README.md
└── docs/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── main.js
    │   └── viewer.js
    └── assets/
        ├── favicon.svg
        ├── images/
        │   └── grid/
        │       ├── video/
        │       ├── MipNerf/
        │       └── Temples/
        ├── pipeline/
        └── pointclouds/
            ├── video/
            ├── MipNerf/
            └── Temples/
```

- `docs/index.html` — project page content and viewer interface.
- `docs/css/style.css` — responsive styling and visual system.
- `docs/js/main.js` — dataset and method selection, viewer initialisation and sample-loading state.
- `docs/js/viewer.js` — Three.js viewer with PLY and GLB loaders and orbit controls.
- `docs/assets/pointclouds/` — sample PLY and GLB geometry used by the viewer.
- `docs/assets/images/grid/` — retained method preview images.
- `docs/assets/pipeline/` — pipeline illustration assets.

## Run locally

The site is static and does not require a build step. Serve the `docs/` directory over HTTP so browser ES modules and model assets load correctly:

```bash
cd docs
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

The viewer imports **Three.js 0.160.0** and its addons from unpkg via an import map. The page also loads the Noto Sans font from Google Fonts. These external resources require an internet connection; local serving alone does not make the page fully offline.

## GitHub Pages

The project page is served from `docs/` on the `master` branch.

Configure the repository under **Settings → Pages → Build and deployment**:

- Source: **Deploy from a branch**
- Branch: `master`
- Folder: `/docs`

Published page: https://sinxcosx07.github.io/recon.bench-site/

## Related repositories and software

- [Reconstruction experiments](https://github.com/sinxcosx07/3D-reconstruction)
- [Observability research](https://github.com/sinxcosx07/single-pass-obs)
- [MASt3R-Fusion](https://github.com/GREAT-WHU/MASt3R-Fusion) — intended primary reconstruction engine
