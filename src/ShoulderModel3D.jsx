import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Schematic teaching model: geometry and pathways are illustrative, not patient-specific anatomy.
export default function ShoulderModel3D({ visible }) {
  const host = useRef(null);
  const visibleRef = useRef(visible);
  const layersRef = useRef(null);
  useEffect(() => { visibleRef.current = visible; }, [visible]);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#18271f');
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(5.2, 3.6, 7.2);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4;
    controls.maxDistance = 14;
    scene.add(new THREE.HemisphereLight(0xe4f2e6, 0x263329, 2.0));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(5, 8, 6); scene.add(key);
    const fill = new THREE.DirectionalLight(0x91b6a1, 1.1); fill.position.set(-5, 2, -4); scene.add(fill);
    const boneMat = new THREE.MeshStandardMaterial({ color: 0xd9d0b8, roughness: 0.78 });
    const muscleMat = new THREE.MeshStandardMaterial({ color: 0x36b36b, roughness: 0.66, transparent: true, opacity: 0.9 });
    const nerveMat = new THREE.MeshStandardMaterial({ color: 0xf0d84a, roughness: 0.42 });
    const arteryMat = new THREE.MeshStandardMaterial({ color: 0xed7068, roughness: 0.42 });
    const bone = new THREE.Group(), muscle = new THREE.Group(), nerve = new THREE.Group(), artery = new THREE.Group();
    scene.add(bone, muscle, nerve, artery);
    layersRef.current = { bone, muscle, nerve, artery };
    const ellipsoid = (parent, mat, pos, scale, rot=[0,0,0]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), mat);
      m.position.set(...pos); m.scale.set(...scale); m.rotation.set(...rot); parent.add(m); return m;
    };
    const rod = (parent, mat, a, b, radius, radial=12) => {
      const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b), delta=end.clone().sub(start);
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, delta.length(), radial), mat);
      mesh.position.copy(start).add(end).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), delta.normalize()); parent.add(mesh); return mesh;
    };
    const tube = (parent, mat, pts, radius) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 72, radius, 10, false), mat);
      parent.add(mesh); return mesh;
    };
    // Clavicle, scapular blade/spine, humeral head and shaft.
    rod(bone, boneMat, [-1.65,1.55,0], [0.65,1.42,0.05], 0.105, 16);
    ellipsoid(bone,boneMat,[-0.62,0.55,-0.12],[0.82,1.02,0.16],[0,0,-0.18]);
    rod(bone,boneMat,[-0.72,0.72,0.08],[0.1,0.9,0.12],0.11,12);
    ellipsoid(bone,boneMat,[0.72,0.65,0.05],[0.52,0.48,0.48]);
    ellipsoid(bone,boneMat,[0.92,0.1,0.02],[0.28,0.5,0.28],[0,0,-0.12]);
    rod(bone,boneMat,[0.95,0.05,0.02],[1.38,-2.05,0.02],0.19,20);
    ellipsoid(bone,boneMat,[1.39,-2.02,0.02],[0.28,0.3,0.27]);
    // Deltoid cap represented as a translucent anatomical teaching volume.
    ellipsoid(muscle,muscleMat,[0.72,0.83,0.39],[0.83,1.13,0.48],[0,0,-0.12]);
    // Axillary nerve: posterior cord -> quadrangular space -> around surgical neck -> deltoid branches.
    tube(nerve,nerveMat,[[-0.85,1.18,0.7],[-0.18,0.93,0.62],[0.25,0.62,0.5],[0.42,0.42,0.42],[0.58,0.22,0.48],[0.67,-0.02,0.54]],0.035);
    tube(nerve,nerveMat,[[0.67,-0.02,0.54],[0.3,0.36,0.72],[0.05,0.8,0.77],[0.18,1.18,0.65],[0.52,1.42,0.5]],0.025);
    tube(nerve,nerveMat,[[0.67,-0.02,0.54],[0.88,0.42,0.72],[1.05,0.86,0.66],[1.16,1.18,0.48]],0.025);
    // Posterior circumflex humeral artery and deltoid branch from thoracoacromial trunk.
    tube(artery,arteryMat,[[-0.95,1.58,0.58],[-0.35,1.28,0.56],[0.02,0.88,0.52],[0.37,0.43,0.49],[0.55,0.08,0.48],[0.72,-0.28,0.42]],0.034);
    tube(artery,arteryMat,[[-1.45,1.58,0.24],[-0.88,1.48,0.35],[-0.22,1.32,0.44],[0.24,1.12,0.48],[0.62,0.94,0.5]],0.03);
    tube(artery,arteryMat,[[0.24,1.12,0.48],[0.55,1.45,0.53],[0.76,1.68,0.46]],0.022);
    const grid = new THREE.GridHelper(8, 16, 0x3b5946, 0x2b4033);
    grid.position.y=-2.28; scene.add(grid);
    bone.visible = !!visibleRef.current.attachments;
    muscle.visible = !!visibleRef.current.muscle;
    nerve.visible = !!visibleRef.current.nerve;
    artery.visible = !!visibleRef.current.artery;
    let frame;
    const render = () => { controls.update(); renderer.render(scene,camera); frame=requestAnimationFrame(render); };
    render();
    const resize = () => { const w=el.clientWidth,h=el.clientHeight; camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h); };
    const observer = new ResizeObserver(resize); observer.observe(el);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); controls.dispose(); renderer.dispose(); el.removeChild(renderer.domElement); scene.traverse(o=>{if(o.geometry)o.geometry.dispose(); if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());}}); };
  }, []);
  useEffect(() => {
    if (!layersRef.current) return;
    layersRef.current.bone.visible = !!visible.attachments;
    layersRef.current.muscle.visible = !!visible.muscle;
    layersRef.current.nerve.visible = !!visible.nerve;
    layersRef.current.artery.visible = !!visible.artery;
  }, [visible.attachments, visible.muscle, visible.nerve, visible.artery]);
  return <div className="shoulder-3d" ref={host} role="img" aria-label="مجسم ثلاثي الأبعاد توضيحي للكتف، قابل للتدوير والتكبير"/>;
}
