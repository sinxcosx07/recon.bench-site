const DATASETS = ['video', 'MipNerf', 'Temples'];
const METHODS = [
  { slug: 'sp_sg', name: 'SuperPoint + SuperGlue', kind: 'PLY' },
  { slug: 'disk', name: 'DISK', kind: 'PLY' },
  { slug: 'loftr', name: 'LoFTR', kind: 'PLY' },
  { slug: 'aliked', name: 'ALIKED', kind: 'PLY' },
  { slug: 'mast3r', name: 'MASt3R', kind: 'PLY' },
  { slug: 'vggt', name: 'VGGT', kind: 'GLB' }
];
const state = { dataset: 'video', method: 'mast3r' };
let viewer = null;
let viewerReady = false;
let started = false;
let requestId = 0;

const $ = id => document.getElementById(id);
const methodOf = slug => METHODS.find(m => m.slug === slug);
const cloudPath = (dataset, slug) =>
  'assets/pointclouds/' + dataset + '/' + slug + (methodOf(slug).kind === 'GLB' ? '.glb' : '.ply');

function renderMethods() {
  const host = $('method-list');
  host.innerHTML = METHODS.map(m =>
    '<button class="method-option' + (m.slug === state.method ? ' active' : '') +
    '" data-method="' + m.slug + '" type="button"><span>' + m.name + '</span><small>' + m.kind + '</small></button>'
  ).join('');
  host.querySelectorAll('[data-method]').forEach(b =>
    b.addEventListener('click', () => select('method', b.dataset.method)));
}

function syncButtons() {
  document.querySelectorAll('.dataset-button').forEach(b =>
    b.classList.toggle('active', b.dataset.dataset === state.dataset));
  document.querySelectorAll('.method-option').forEach(b =>
    b.classList.toggle('active', b.dataset.method === state.method));
}

function setStatus(message, status, failed) {
  const overlay = $('viewer-overlay');
  overlay.textContent = message;
  overlay.style.display = message && !failed ? 'flex' : 'none';
  $('viewer-fallback').classList.toggle('visible', !!failed);
  $('viewer-status').textContent = status;
}

async function refresh() {
  const id = ++requestId;
  const path = cloudPath(state.dataset, state.method);
  $('viewer-title').textContent = state.dataset.toUpperCase() + ' / ' + methodOf(state.method).name;
  $('viewer-file').textContent = 'SAMPLE: ' + path;
  if (!viewerReady) return setStatus('', 'VIEWER UNAVAILABLE', true);
  setStatus('Loading sample geometry…', 'LOADING', false);
  try {
    const ok = await viewer.loadCloud(path);
    if (id !== requestId || !ok) return;
    setStatus('', 'SAMPLE ASSET / NOT GEOREFERENCED', false);
  } catch (error) {
    if (id !== requestId) return;
    setStatus('', 'ASSET UNAVAILABLE', true);
  }
}

function select(kind, slug) {
  if (kind === 'dataset') {
    if (!DATASETS.includes(slug)) return;
    state.dataset = slug;
  } else {
    if (!methodOf(slug)) return;
    state.method = slug;
  }
  started = true;
  syncButtons();
  refresh();
}

document.addEventListener('DOMContentLoaded', async () => {
  document.querySelectorAll('.dataset-button').forEach(b =>
    b.addEventListener('click', () => select('dataset', b.dataset.dataset)));
  renderMethods();
  $('reset-view').addEventListener('click', () => { if (viewerReady) viewer.resetCamera(); });

  try {
    viewer = await import('./viewer.js');
    viewer.initViewer('viewer-canvas-container');
    viewerReady = true;
  } catch (error) {
    viewerReady = false;
  }

  const start = () => { if (!started) { started = true; refresh(); } };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { observer.disconnect(); start(); }
    }, { rootMargin: '200px' });
    observer.observe($('viewer-canvas-container'));
  } else {
    start();
  }
});
