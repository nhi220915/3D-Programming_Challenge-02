import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { createRoom } from './environment/Room';
import { FurnitureFactory } from './furniture/FurnitureFactory';
import { RaycasterManager } from './interaction/RaycasterManager';
import { DragControls } from './interaction/DragControls';
import { UIManager } from './ui/UIManager';
import { AnimationManager } from './utils/AnimationManager';
import { SoundManager } from './utils/SoundManager';

// ==================== SCENE SETUP ====================
const canvas = document.getElementById('canvas');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);
scene.fog = new THREE.Fog(0x1a1a2e, 10, 50);

// ==================== CAMERA SETUP ====================
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(8, 8, 8);
camera.lookAt(0, 0, 0);

// ==================== RENDERER SETUP ====================
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true,
  alpha: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// ==================== LIGHTING ====================
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(10, 15, 5);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
directionalLight.shadow.camera.near = 0.5;
directionalLight.shadow.camera.far = 50;
directionalLight.shadow.camera.left = -15;
directionalLight.shadow.camera.right = 15;
directionalLight.shadow.camera.top = 15;
directionalLight.shadow.camera.bottom = -15;
scene.add(directionalLight);

// Point light for additional ambiance
const pointLight = new THREE.PointLight(0xffa95c, 0.3);
pointLight.position.set(-5, 3, -5);
scene.add(pointLight);

// ==================== ORBIT CONTROLS ====================
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 5;
controls.maxDistance = 30;
controls.maxPolarAngle = Math.PI / 2 - 0.1; // Prevent going below ground
controls.target.set(0, 0, 0);

// ==================== ROOM ENVIRONMENT ====================
const room = createRoom(scene);

// ==================== FURNITURE MANAGEMENT ====================
const furnitureFactory = new FurnitureFactory(scene);
const furnitureList = [];

// ==================== INTERACTION MANAGERS ====================
const raycasterManager = new RaycasterManager(camera, furnitureList);
const dragControls = new DragControls(camera, canvas, furnitureList, controls);
const animationManager = new AnimationManager();
const soundManager = new SoundManager();

// ==================== UI MANAGER ====================
let selectedFurniture = null;

const uiManager = new UIManager({
  onAddSofa: () => {
    const variant = document.getElementById('sofa-type').value;
    const sofa = furnitureFactory.createSofa(variant);
    furnitureList.push(sofa);
    animationManager.animateAdd(sofa);
    soundManager.playPlaceSound();
  },
  onAddTable: () => {
    const variant = document.getElementById('table-type').value;
    const table = furnitureFactory.createTable(variant);
    furnitureList.push(table);
    animationManager.animateAdd(table);
    soundManager.playPlaceSound();
  },
  onAddChair: () => {
    const variant = document.getElementById('chair-type').value;
    const chair = furnitureFactory.createChair(variant);
    furnitureList.push(chair);
    animationManager.animateAdd(chair);
    soundManager.playPlaceSound();
  },
  onRemove: () => {
    if (selectedFurniture) {
      const index = furnitureList.indexOf(selectedFurniture);
      if (index > -1) {
        animationManager.animateRemove(selectedFurniture, () => {
          scene.remove(selectedFurniture);
          furnitureList.splice(index, 1);
          selectedFurniture = null;
          uiManager.updateInfo('Đã xóa nội thất');
        });
        soundManager.playClickSound();
      }
    }
  },
  onColorChange: (color) => {
    if (selectedFurniture) {
      animationManager.animateColorChange(selectedFurniture, color);
      soundManager.playClickSound();
    }
  },
  onReset: () => {
    furnitureList.forEach(furniture => {
      animationManager.animateRemove(furniture, () => {
        scene.remove(furniture);
      });
    });
    furnitureList.length = 0;
    selectedFurniture = null;
    uiManager.updateInfo('Đã reset phòng');
    soundManager.playClickSound();
  }
});

// ==================== MOUSE INTERACTION ====================
canvas.addEventListener('click', (event) => {
  const intersected = raycasterManager.checkIntersection(event);

  if (intersected) {
    // Deselect previous
    if (selectedFurniture) {
      selectedFurniture.traverse((child) => {
        if (child.isMesh) {
          child.material.emissive.setHex(0x000000);
        }
      });
    }

    // Select new
    selectedFurniture = intersected;
    selectedFurniture.traverse((child) => {
      if (child.isMesh) {
        child.material.emissive.setHex(0x444444);
      }
    });

    uiManager.updateInfo(`Đã chọn: ${selectedFurniture.userData.type || 'Nội thất'}`);
    soundManager.playClickSound();
  }
});

// Enable dragging
dragControls.enable();

// ==================== ANIMATION LOOP ====================
function animate() {
  requestAnimationFrame(animate);

  controls.update();
  renderer.render(scene, camera);
}

// ==================== WINDOW RESIZE ====================
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==================== START APPLICATION ====================
console.log('🏠 3D Home Design App - Khởi động thành công!');
console.log('📦 Furniture:', furnitureList.length);

animate();
