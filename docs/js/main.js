import { initViewer, loadCloud, resetCamera } from './viewer.js';

const DATASETS = [
  {slug:'video',name:'Video sequence'},
  {slug:'MipNerf',name:'Mip-NeRF scene'},
  {slug:'Temples',name:'Temple scene'}
];
const METHODS = [
  {slug:'sp_sg',name:'SuperPoint + SuperGlue',kind:'PLY'},
  {slug:'disk',name:'DISK',kind:'PLY'},
  {slug:'loftr',name:'LoFTR',kind:'PLY'},
  {slug:'aliked',name:'ALIKED',kind:'PLY'},
  {slug:'mast3r',name:'MASt3R',kind:'PLY'},
  {slug:'vggt',name:'VGGT',kind:'GLB'}
];
const state = {dataset:'video',method:'mast3r'};
let viewerReady = false;

const cloudPath = (dataset, method) => {
  const selected = METHODS.find(item => item.slug === method);
  const extension = selected?.kind === 'GLB' ? 'glb' : 'ply';
  return \`assets/pointclouds/\${dataset}/\${method}.\${extension}\`;
};

function renderMethodList() {
  const host = document.getElementById('method-list');
  if (!host) return;
  host.innerHTML = METHODS.map(method => \`
    <button class="method-option \${method.slug === state.method ? 'active' : ''}"
            data-method="\${method.slug}" type="button">
      <span>\${method.name}</span><small>\${method.kind}</small>
    </button>\`).join('');
  host.querySelectorAll('[data-method]').forEach(button => {
    button.addEventListener('click', () => selectMethod(button.dataset.method));
  });
}

function setDatasetButtons() {
  document.querySelectorAll('.dataset-button').forEach(button => {
    button.classList.toggle('active', button.dataset.dataset === state.dataset);
  });
}

function setMethodButtons() {
  document.querySelectorAll('.method-option').forEach(button => {
    button.classList.toggle('active', button.dataset.method === state.method);
  });
}

async function refresh() {
  const overlay = document.getElementById('viewer-overlay');
  const status = document.getElementById('viewer-status');
  const title = document.getElementById('viewer-title');
  const file = document.getElementById('viewer-file');
  const fallback = document.getElementById('viewer-fallback');
  if (!overlay || !status || !title || !file || !fallback) return;

  const selectedMethod = METHODS.find(method => method.slug === state.method);
  const path = cloudPath(state.dataset, state.method);
  title.textContent = \`\${state.dataset.toUpperCase()} / \${selectedMethod?.name ?? state.method}\`;
  file.textContent = \`SAMPLE: \${path}\`;

  if (!viewerReady) {
    overlay.textContent = 'Interactive viewer unavailable — static page remains usable';
    status.textContent = 'VIEWER UNAVAILABLE';
    fallback.classList.add('visible');
    return;
  }

  overlay.textContent = 'Loading sample geometry…';
  overlay.style.display = 'flex';
  fallback.classList.remove('visible');

  try {
    await loadCloud(path);
    overlay.textContent = '';
    overlay.style.display = 'none';
    status.textContent = 'SAMPLE ASSET / NOT GEOREFERENCED';
  } catch {
    overlay.textContent = 'Sample asset unavailable';
    status.textContent = 'STATIC FALLBACK';
    fallback.classList.add('visible');
  }
}

function selectDataset(slug) {
  if (!DATASETS.some(dataset => dataset.slug === slug)) return;
  state.dataset = slug;
  setDatasetButtons();
  renderMethodList();
  refresh();
}

function selectMethod(slug) {
  if (!METHODS.some(method => method.slug === slug)) return;
  state.method = slug;
  setMethodButtons();
  refresh();
}

function setupMenu() {
  const button = document.getElementById('menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (!button || !nav) return;

  button.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', 'Open navigation');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.dataset-button').forEach(button => {
    button.addEventListener('click', () => selectDataset(button.dataset.dataset));
  });

  renderMethodList();
  setDatasetButtons();
  setupMenu();

  const reset = document.getElementById('reset-view');
  reset?.addEventListener('click', () => resetCamera());

  try {
    initViewer('viewer-canvas-container');
    viewerReady = true;
    document.getElementById('viewer-fallback')?.classList.remove('visible');
  } catch {
    viewerReady = false;
    document.getElementById('viewer-fallback')?.classList.add('visible');
  }

  refresh();
});
