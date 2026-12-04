import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';
import './style.css';

document.querySelector('#app').innerHTML = `
<header><div><h1>LP Flaker M-761A</h1><p>Interactive 3D Operator Training Model</p></div><div class="status"><i></i> MODEL ONLINE</div></header>
<main><section id="viewer"><div id="loading"><b>Đang tải mô hình Flaker...</b><span>OBJ/MTL</span></div><div class="help">Chuột trái: xoay • Chuột phải: di chuyển • Cuộn: zoom</div></section>
<aside><h2>Equipment overview</h2><p class="muted">Mô hình concept phục vụ học vận hành, chưa dùng cho chế tạo.</p><div class="cards"><article><small>TAG</small><strong>M-761A</strong></article><article><small>STATUS</small><strong class="green">AVAILABLE</strong></article><article><small>DRUM SPEED</small><strong>1–3 rpm</strong></article><article><small>CW FLOW</small><strong>40,000 kg/h</strong></article></div><h3>Model controls</h3><button id="reset">Reset camera</button><button id="rotate" class="active">Auto rotate: ON</button><button id="wire">Wireframe: OFF</button><h3>Included equipment</h3><ul><li>Main Drum and shaft</li><li>Assistant Roller</li><li>Melting Pan and jacket</li><li>Scraper and Flake Hopper</li><li>Crusher and Screw Conveyor</li><li>Rotary Valve and Big Bag station</li></ul></aside></main>`;

const host=document.querySelector('#viewer');
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x0b121a); scene.fog=new THREE.Fog(0x0b121a,12,35);
const camera=new THREE.PerspectiveCamera(42,host.clientWidth/host.clientHeight,.01,100); camera.position.set(9,-10,7);
const renderer=new THREE.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(host.clientWidth,host.clientHeight); renderer.shadowMap.enabled=true; renderer.outputColorSpace=THREE.SRGBColorSpace; host.prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xb9dcff,0x26323b,2.1)); const sun=new THREE.DirectionalLight(0xffffff,3); sun.position.set(5,-4,12); sun.castShadow=true; scene.add(sun);
const grid=new THREE.GridHelper(25,25,0x2d98bd,0x23404d); grid.rotation.x=Math.PI/2; grid.position.z=-3.05; scene.add(grid);
const controls=new OrbitControls(camera,renderer.domElement); controls.enableDamping=true; controls.target.set(.8,0,.2); controls.autoRotate=true; controls.autoRotateSpeed=.7; controls.minDistance=5; controls.maxDistance=25;
let model;
new MTLLoader().setPath('/models/').load('LP_Flaker_M761A.mtl', mats=>{mats.preload(); new OBJLoader().setMaterials(mats).setPath('/models/').load('LP_Flaker_M761A.obj',obj=>{model=obj; model.scale.setScalar(.001); model.rotation.x=-Math.PI/2; model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}}); scene.add(model); document.querySelector('#loading').remove();},undefined,e=>{document.querySelector('#loading').innerHTML='<b>Không tải được mô hình</b><span>Kiểm tra thư mục public/models</span>'; console.error(e);});});
const home=()=>{camera.position.set(9,-10,7);controls.target.set(.8,0,.2);controls.update()};
document.querySelector('#reset').onclick=home;
document.querySelector('#rotate').onclick=e=>{controls.autoRotate=!controls.autoRotate;e.currentTarget.textContent=`Auto rotate: ${controls.autoRotate?'ON':'OFF'}`;e.currentTarget.classList.toggle('active',controls.autoRotate)};
document.querySelector('#wire').onclick=e=>{let on=e.currentTarget.textContent.includes('OFF'); if(model)model.traverse(o=>{if(o.isMesh)o.material.wireframe=on});e.currentTarget.textContent=`Wireframe: ${on?'ON':'OFF'}`};
addEventListener('resize',()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight)});
(function loop(){requestAnimationFrame(loop);controls.update();renderer.render(scene,camera)})();
