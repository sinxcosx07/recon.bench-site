import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {PLYLoader} from 'three/addons/loaders/PLYLoader.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

let scene,camera,renderer,controls,container,currentObject,ready=false,animationId;
let loadToken=0;
const MAX_SAMPLES=16000;
const POINT_RATIO=.0016;
const POINT_MIN=.0012;

export function initViewer(containerId){
  container=document.getElementById(containerId);
  if(!container)throw new Error('viewer container not found');
  const w=container.clientWidth||800,h=container.clientHeight||480;
  scene=new THREE.Scene();
  camera=new THREE.PerspectiveCamera(48,w/h,.001,10000);
  camera.position.set(0,0,4);
  scene.add(new THREE.HemisphereLight(0xdce6d6,0x273329,1.3));
  const light=new THREE.DirectionalLight(0xffffff,.85);light.position.set(1,2,3);scene.add(light);
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));
  renderer.setSize(w,h);renderer.setClearColor(0x000000,0);
  container.appendChild(renderer.domElement);
  controls=new OrbitControls(camera,renderer.domElement);
  controls.enableDamping=true;controls.dampingFactor=.075;controls.zoomSpeed=.65;controls.screenSpacePanning=true;
  controls.minDistance=.005;controls.maxDistance=100000;
  window.addEventListener('resize',onResize);
  ready=true;animate();
}
function onResize(){
  if(!container||!renderer)return;
  const w=container.clientWidth,h=container.clientHeight;if(!w||!h)return;
  camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);
}
function animate(){
  animationId=requestAnimationFrame(animate);
  if(!ready)return;
  controls.update();renderer.render(scene,camera);
}
function clearObject(object){
  object.traverse(child=>{
    if(child.geometry)child.geometry.dispose();
    if(child.material){const mats=Array.isArray(child.material)?child.material:[child.material];mats.forEach(m=>{if(m.map)m.map.dispose();m.dispose();});}
  });
}
function geometryStats(root){
  let total=0;
  root.traverse(child=>{if(child.geometry?.attributes?.position)total+=child.geometry.attributes.position.count;});
  return total;
}
function samplePositions(root){
  root.updateMatrixWorld(true);
  const total=geometryStats(root);if(!total)return [];
  const stride=Math.max(1,Math.floor(total/MAX_SAMPLES)),out=[],v=new THREE.Vector3();
  root.traverse(child=>{
    const a=child.geometry?.attributes?.position;if(!a)return;
    for(let i=0;i<a.count;i+=stride){v.fromBufferAttribute(a,i).applyMatrix4(child.matrixWorld);out.push(v.x,v.y,v.z);}
  });
  return out;
}
function bounds(positions){
  const n=positions.length/3,c=new THREE.Vector3();
  for(let i=0;i<n;i++){c.x+=positions[i*3];c.y+=positions[i*3+1];c.z+=positions[i*3+2];}
  c.divideScalar(n);
  const d=[];
  for(let i=0;i<n;i++){const x=positions[i*3]-c.x,y=positions[i*3+1]-c.y,z=positions[i*3+2]-c.z;d.push(Math.hypot(x,y,z));}
  d.sort((a,b)=>a-b);const r=d[Math.min(Math.floor(n*.95),n-1)]||1;
  return {center:c,radius:r};
}
function frame({center,radius}){
  const distance=radius*2.5;
  controls.target.copy(center);camera.position.copy(center).add(new THREE.Vector3(distance*.25,distance*.22,distance));
  camera.near=Math.max(radius*.001,.0001);camera.far=Math.max(radius*60,camera.near*1000);camera.updateProjectionMatrix();
  controls.minDistance=Math.max(distance*.08,.001);controls.maxDistance=distance*10;
  controls.update();
}
function stylePoints(root,radius){
  root.traverse(child=>{
    if(!child.isPoints)return;
    const hasColor=!!child.geometry.attributes.color;
    if(child.material)child.material.dispose();
    child.material=new THREE.PointsMaterial({size:Math.max(radius*POINT_RATIO,POINT_MIN),sizeAttenuation:true,vertexColors:hasColor,color:hasColor?0xffffff:0xb4c594});
  });
}
function loadAsset(path){
  const ext=path.split(/[?#]/)[0].split('.').pop().toLowerCase();
  return new Promise((resolve,reject)=>{
    const loader=(ext==='glb'||ext==='gltf')?new GLTFLoader():new PLYLoader();
    loader.load(path,result=>{
      if(ext==='glb'||ext==='gltf')resolve(result.scene);
      else resolve(new THREE.Points(result));
    },undefined,reject);
  });
}
export async function loadCloud(path){
  if(!ready)throw new Error('viewer not ready');
  const token=++loadToken;
  const object=await loadAsset(path);
  if(token!==loadToken){clearObject(object);return false;}
  const ext=path.split(/[?#]/)[0].split('.').pop().toLowerCase();
  if(ext==='ply')object.rotation.x=Math.PI;
  const positions=samplePositions(object);
  if(!positions.length){clearObject(object);throw new Error('empty geometry');}
  const b=bounds(positions);
  if(currentObject){scene.remove(currentObject);clearObject(currentObject);}
  stylePoints(object,b.radius);
  scene.add(object);currentObject=object;frame(b);
  return true;
}
export function resetCamera(){
  if(!currentObject)return;
  const p=samplePositions(currentObject);if(!p.length)return;frame(bounds(p));
}
