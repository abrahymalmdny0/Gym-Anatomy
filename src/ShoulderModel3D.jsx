import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Uses the openly licensed Z-Anatomy / BodyParts3D meshes converted for web by
// ArianArsenal/anatomy-explorer. The source atlas does not include patient-specific anatomy.
const MODEL_BASE = 'https://cdn.jsdelivr.net/gh/ArianArsenal/anatomy-explorer@main/public/models/';
const LAYER_FILES = [
  { id: 'bone', file: 'skeleton.glb', color: 0xd9d0b8, visibleKey: 'attachments',
    match: /clavicle|scapula|humerus/i },
  { id: 'muscle', file: 'muscles.glb', color: 0x36b36b, visibleKey: 'muscle',
    match: /deltoid|supraspinatus|infraspinatus|teres minor|teres major|subscapularis|trapezius|pectoralis major|biceps brachii|triceps brachii/i },
  { id: 'nerve', file: 'nerves.glb', color: 0xf0d84a, visibleKey: 'nerve',
    match: /axillary nerve|suprascapular nerve|subscapular nerve|posterior cord|brachial plexus/i },
  { id: 'artery', file: 'arteries.glb', color: 0xe84b45, visibleKey: 'artery',
    match: /axillary artery|thoracoacromial|posterior circumflex humeral|subscapular artery|suprascapular artery|circumflex scapular/i },
];

function originalNodeName(gltf, node) {
  const association = gltf.parser.associations.get(node);
  const index = association?.nodes;
  return index !== undefined ? (gltf.parser.json.nodes[index]?.name || node.name) : node.name;
}

function rightOrMidline(name) {
  const side = name.match(/\.([lr])$/i);
  return !side || side[1].toLowerCase() === 'r';
}

export default function ShoulderModel3D({ visible }) {
  const host = useRef(null);
  const layersRef = useRef(null);
  const [status, setStatus] = useState('جاري تحميل النماذج التشريحية الموثّقة…');
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const visibleRef = useRef(visible);
  useEffect(() => { visibleRef.current = visible; }, [visible]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let frame = 0;
    let observer;
    let renderer;
    let controls;
    let scene;
    let root;
    let loadedScenes = [];

    const start = async () => {
      scene = new THREE.Scene();
      scene.background = new THREE.Color('#18271f');
      const camera = new THREE.PerspectiveCamera(34, 1, 0.01, 100);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setSize(el.clientWidth || 600, el.clientHeight || 390);
      el.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.065;
      controls.minDistance = 0.35;
      controls.maxDistance = 6;

      scene.add(new THREE.HemisphereLight(0xe4f2e6, 0x263329, 1.8));
      const key = new THREE.DirectionalLight(0xffffff, 2.0);
      key.position.set(3, 5, 5); scene.add(key);
      const fill = new THREE.DirectionalLight(0x91b6a1, 0.9);
      fill.position.set(-4, 2, -4); scene.add(fill);

      const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
      const fileProgress = [0, 0, 0, 0];
      const updateProgress = (index, value) => {
        // Browser progress events can occasionally report loaded bytes beyond
        // the current total; clamp each file before averaging the four layers.
        const boundedValue = Math.min(1, Math.max(0, value));
        fileProgress[index] = Math.max(fileProgress[index], boundedValue);
        const percentage = Math.round(
          fileProgress.reduce((sum, item) => sum + item, 0) / fileProgress.length * 100
        );
        setProgress(Math.min(100, Math.max(0, percentage)));
      };
      const loadTracked = (index, url) => new Promise((resolve, reject) => {
        loader.load(url, gltf => { updateProgress(index, 1); resolve(gltf); }, event => {
          if (event.lengthComputable && event.total > 0) updateProgress(index, event.loaded / event.total);
        }, reject);
      });
      const skeletonGltf = await loadTracked(0, MODEL_BASE + 'skeleton.glb');
      if (disposed) return;
      skeletonGltf.scene.updateMatrixWorld(true);
      const bodyBox = new THREE.Box3().setFromObject(skeletonGltf.scene);
      const bodySize = bodyBox.getSize(new THREE.Vector3());
      const bodyCenter = bodyBox.getCenter(new THREE.Vector3());
      const scale = bodySize.y > 0 ? 1.75 / bodySize.y : 1;

      root = new THREE.Group();
      root.scale.setScalar(scale);
      root.position.set(-bodyCenter.x * scale, -bodyBox.min.y * scale, -bodyCenter.z * scale);
      scene.add(root);
      root.updateMatrixWorld(true);

      const selectedBounds = new THREE.Box3();
      let selectedCount = 0;
      const shoulderRegion = new THREE.Box3(
        new THREE.Vector3(-0.62, 1.12, -0.48),
        new THREE.Vector3(0.62, 1.76, 0.48)
      );

      // Load optional anatomy layers independently: one failed CDN request must
      // never prevent the already-loaded skeleton or other layers from rendering.
      const layerResults = await Promise.all(LAYER_FILES.map(async (layer, index) => {
        if (layer.file === 'skeleton.glb') return { layer, gltf: skeletonGltf };
        try {
          const gltf = await loadTracked(index, MODEL_BASE + layer.file);
          return { layer, gltf };
        } catch (error) {
          updateProgress(index, 1);
          console.error(`Failed to load anatomy layer ${layer.file}:`, error);
          return { layer, error };
        }
      }));
      if (disposed) return;
      const allLayers = layerResults.filter(result => result.gltf);

      for (const { layer, gltf } of allLayers) {
        gltf.scene.updateMatrixWorld(true);
        const layerRoot = new THREE.Group();
        layerRoot.name = layer.id;
        layerRoot.add(gltf.scene);
        root.add(layerRoot);
        loadedScenes.push(gltf.scene);

        const candidates = gltf.scene.children.map(node => ({
          node,
          name: originalNodeName(gltf, node),
        }));
        let chosen = candidates.filter(item => layer.match.test(item.name) && rightOrMidline(item.name));

        // If a source release uses an alternate translated label, use the calibrated
        // shoulder-volume crop rather than inventing a hand-drawn pathway.
        if (!chosen.length) {
          chosen = candidates.filter(({ node }) => {
            const bounds = new THREE.Box3().setFromObject(node);
            bounds.applyMatrix4(root.matrixWorld);
            return bounds.intersectsBox(shoulderRegion);
          });
        }

        for (const { node } of candidates) node.visible = false;
        for (const { node } of chosen) {
          node.visible = true;
          node.traverse(object => {
            if (!object.isMesh) return;
            object.material = new THREE.MeshStandardMaterial({
              color: layer.color,
              roughness: layer.id === 'nerve' || layer.id === 'artery' ? 0.42 : 0.68,
              metalness: 0.0,
              side: THREE.DoubleSide,
              vertexColors: false,
            });
          });
          const bounds = new THREE.Box3().setFromObject(node);
          selectedBounds.union(bounds);
          selectedCount++;
        }
        layerRoot.visible = !!visibleRef.current[layer.visibleKey];
      }

      root.updateMatrixWorld(true);
      // Frame the actual matched shoulder meshes, not the entire hidden body atlas.
      selectedBounds.applyMatrix4(root.matrixWorld);
      const target = selectedBounds.isEmpty()
        ? new THREE.Vector3(0, 1.42, 0)
        : selectedBounds.getCenter(new THREE.Vector3());
      const radius = selectedBounds.isEmpty() ? 0.55 : selectedBounds.getBoundingSphere(new THREE.Sphere()).radius;
      controls.target.copy(target);
      camera.position.copy(target).add(new THREE.Vector3(0.55, 0.18, Math.max(0.85, radius * 3.2)));
      controls.update();

      layersRef.current = Object.fromEntries(root.children.map(group => [group.name, group]));
      setStatus(selectedCount ? '' : 'تم تحميل الملفات، لكن تعذر تحديد أجزاء الكتف في النموذج.');
      setLoading(false);
      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      observer = new ResizeObserver(resize);
      observer.observe(el);
      const render = () => {
        controls.update();
        renderer.render(scene, camera);
        frame = requestAnimationFrame(render);
      };
      render();
    };

    start().catch(error => {
      console.error('Shoulder anatomy model failed to load:', error);
      if (!disposed) {
        setLoading(false);
        setStatus('تعذر تحميل المجسم حالياً. تحقق من الاتصال بالإنترنت وحاول تحديث الصفحة.');
      }
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      controls?.dispose();
      if (scene) scene.traverse(object => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) (Array.isArray(object.material) ? object.material : [object.material]).forEach(material => material.dispose());
      });
      renderer?.dispose();
      if (renderer?.domElement?.parentNode === el) el.removeChild(renderer.domElement);
      layersRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!layersRef.current) return;
    for (const layer of LAYER_FILES) {
      const group = layersRef.current[layer.id];
      if (group) group.visible = !!visible[layer.visibleKey];
    }
  }, [visible.attachments, visible.muscle, visible.nerve, visible.artery]);

  return <div className="shoulder-3d" ref={host} role="img" aria-label="مجسم تشريحي ثلاثي الأبعاد من بيانات Z-Anatomy يوضح عظام الكتف وعضلاته وأعصابه وشرايينه، قابل للتدوير والتكبير">
    {(loading || status) && <div className={`model-loading${loading ? ' is-loading' : ''}`}>
      <div className="model-loading-content">
        <span>{status}</span>
        {loading && <>
          <div className="model-progress-track" role="progressbar" aria-label="تقدم تحميل المجسم التشريحي" aria-valuemin="0" aria-valuemax="100" aria-valuenow={progress}>
            <div className="model-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <strong className="model-progress-value">{progress}%</strong>
        </>}
      </div>
    </div>}
  </div>;
}
