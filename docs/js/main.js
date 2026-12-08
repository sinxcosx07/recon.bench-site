import { initViewer, loadCloud, resetCamera } from './viewer.js';

const DATASETS = [
  {slug:'video',name:'Video sequence',note:'Prior reconstruction experiment'},
  {slug:'MipNerf',name:'Mip-NeRF scene',note:'Method comparison artifact'},
  {slug:'Temples',name:'Temple scene',note:'Method comparison artifact'}
];
const METHODS = [
  {slug:'sp_sg',name:'SuperPoint + SuperGlue',short:'SP + SG',kind:'PLY'},
  {slug:'disk',name:'DISK',short:'DISK',kind:'PLY'},
  {slug:'loftr',name:'LoFTR',short:'LoFTR',kind:'PLY'},
  {slug:'aliked',name:'ALIKED',short:'ALIKED',kind:'PLY'},
  {slug:'mast3r',name:'MASt3R',short:'MASt3R',kind:'PLY'},
  {slug:'vggt',name:'VGGT',short:'VGGT',kind:'GLB'}
];
const state={dataset:'video',method:'mast3r'};
let viewerReady=false;

const imagePath=(dataset,method)=>`assets/images/grid/${dataset}/${method}.png`;
const cloudPath=(dataset,method)=>`assets/pointclouds/${dataset}/${method}.${METHODS.find(x=>x.slug===method)?.kind==='GLB'?'glb':'ply'}`;

function renderMethodList(){
  const host=document.getElementById('method-list');
  host.innerHTML=METHODS.map(m=>`<button class="method-option ${m.slug===state.method?'active':''}" data-method="${m.slug}" type="button"><span>${m.name}</span><small>${m.kind}</small></button>`).join('');
  host.querySelectorAll('[data-method]').forEach(btn=>btn.addEventListener('click',()=>selectMethod(btn.dataset.method)));
}
function renderGallery(){
  const host=document.getElementById('gallery-grid');
  host.innerHTML=METHODS.map(m=>`<button class="gallery-item ${m.slug===state.method?'active':''}" data-method="${m.slug}" type="button"><span class="gallery-thumb"><img src="${imagePath(state.dataset,m.slug)}" alt="" loading="lazy" onerror="this.style.display='none'"><span class="gallery-fallback">◈</span></span><strong>${m.short}</strong><small>${m.kind} / ${state.dataset}</small></button>`).join('');
  host.querySelectorAll('[data-method]').forEach(btn=>btn.addEventListener('click',()=>selectMethod(btn.dataset.method)));
}
function setDatasetButtons(){
  document.querySelectorAll('.dataset-button').forEach(btn=>btn.classList.toggle('active',btn.dataset.dataset===state.dataset));
}
function setMethodButtons(){
  document.querySelectorAll('.method-option').forEach(btn=>btn.classList.toggle('active',btn.dataset.method===state.method));
  document.querySelectorAll('.gallery-item').forEach(btn=>btn.classList.toggle('active',btn.dataset.method===state.method));
}
async function refresh(){
  const overlay=document.getElementById('viewer-overlay');
  const status=document.getElementById('viewer-status');
  const title=document.getElementById('viewer-title');
  const file=document.getElementById('viewer-file');
  const fallback=document.getElementById('viewer-fallback');
  const path=cloudPath(state.dataset,state.method);
  title.textContent=`${state.dataset.toUpperCase()} / ${METHODS.find(m=>m.slug===state.method).short}`;
  file.textContent=`ASSET: ${path}`;
  if(!viewerReady){overlay.textContent='Interactive viewer is unavailable';return;}
  overlay.textContent='Loading reconstruction asset…';
  overlay.style.display='flex';
  fallback.classList.remove('visible');
  try{
    await loadCloud(path);
    overlay.textContent='';
    overlay.style.display='none';
    status.textContent='INTERACTIVE SAMPLE ASSET';
  }catch(error){
    overlay.textContent='3D asset could not be loaded';
    status.textContent='STATIC PREVIEW';
    fallback.classList.add('visible');
  }
}
function selectDataset(slug){
  if(!DATASETS.some(x=>x.slug===slug))return;
  state.dataset=slug;setDatasetButtons();renderMethodList();renderGallery();refresh();
}
function selectMethod(slug){
  if(!METHODS.some(x=>x.slug===slug))return;
  state.method=slug;setMethodButtons();renderGallery();refresh();
}
function setupMenu(){
  const btn=document.getElementById('menu-toggle');
  const nav=document.querySelector('.nav-links');
  btn.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    btn.setAttribute('aria-expanded',String(open));
    btn.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}));
}
document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.dataset-button').forEach(btn=>btn.addEventListener('click',()=>selectDataset(btn.dataset.dataset)));
  renderMethodList();renderGallery();setDatasetButtons();setupMenu();
  const reset=document.getElementById('reset-view');
  reset.addEventListener('click',()=>resetCamera());
  try{initViewer('viewer-canvas-container');viewerReady=true;document.getElementById('viewer-fallback').classList.remove('visible');}catch(error){document.getElementById('viewer-fallback').classList.add('visible');}
  refresh();
});
