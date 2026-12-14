import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Anatomical teaching schematic. Landmarks and pathways are spatially organized
// to explain relationships, but are not a patient-specific or clinically calibrated model.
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
    camera.position.set(4.8, 3.0, 7.8);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.8;
    controls.maxDistance = 13;
    controls.target.set(0.1, 0.25, 0);

    scene.add(new THREE.HemisphereLight(0xe4f2e6, 0x263329, 2.0));
    const key = new THREE.DirectionalLight(0xffffff, 2.1);
    key.position.set(5, 7, 7); scene.add(key);
    const fill = new THREE.DirectionalLight(0x91b6a1, 1.0);
    fill.position.set(-5, 2, -5); scene.add(fill);

    const boneMat = new THREE.MeshStandardMaterial({ color: 0xd9d0b8, roughness: 0.78 });
    const muscleMat = new THREE.MeshStandardMaterial({ color: 0x36b36b, roughness: 0.62, side: THREE.DoubleSide });
    const nerveMat = new THREE.MeshStandardMaterial({ color: 0xf0d84a, roughness: 0.4 });
    const arteryMat = new THREE.MeshStandardMaterial({ color: 0xe84b45, roughness: 0.38 });
    const tendonMat = new THREE.MeshStandardMaterial({ color: 0xe8dfca, roughness: 0.72 });
    const bone = new THREE.Group(), muscle = new THREE.Group(), nerve = new THREE.Group(), artery = new THREE.Group();
    scene.add(bone, muscle, nerve, artery);
    layersRef.current = { bone, muscle, nerve, artery };

    const ellipsoid = (parent, mat, pos, scale, rot=[0,0,0]) => {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), mat);
      mesh.position.set(...pos); mesh.scale.set(...scale); mesh.rotation.set(...rot);
      parent.add(mesh); return mesh;
    };
    const tube = (parent, mat, pts, radius, tubularSegments=64) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, tubularSegments, radius, 10, false), mat);
      parent.add(mesh); return mesh;
    };
    const taperedBundle = (parent, mat, pts, maxRadius) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
      const segments = 52, radial = 16, frames = curve.computeFrenetFrames(segments, false);
      const positions = [], indices = [];
      for (let i=0; i<=segments; i++) {
        const t=i/segments, center=curve.getPointAt(t);
        const profile=Math.pow(Math.max(0, Math.sin(Math.PI*t)), 0.72);
        const r=maxRadius*(0.035+0.965*profile);
        for (let j=0; j<radial; j++) {
          const a=2*Math.PI*j/radial;
          const normal=frames.normals[i].clone().multiplyScalar(Math.cos(a));
          const binormal=frames.binormals[i].clone().multiplyScalar(Math.sin(a));
          // Clone the center for each radial vertex; mutating it here distorts the entire ring.
          const p=center.clone().add(normal.add(binormal).multiplyScalar(r));
          positions.push(p.x,p.y,p.z);
        }
      }
      for (let i=0; i<segments; i++) for(let j=0;j<radial;j++) {
        const a=i*radial+j, b=i*radial+(j+1)%radial, c=(i+1)*radial+j, d=(i+1)*radial+(j+1)%radial;
        indices.push(a,c,b,b,c,d);
      }
      const geometry=new THREE.BufferGeometry();
      geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
      geometry.setIndex(indices); geometry.computeVertexNormals();
      const mesh=new THREE.Mesh(geometry,mat); parent.add(mesh); return mesh;
    };

    // Bony landmarks: curved clavicle, scapular blade, spine/acromion/coracoid,
    // glenoid region, humeral head and proximal shaft.
    tube(bone,boneMat,[[-1.62,1.58,0.02],[-1.08,1.72,0.05],[-0.45,1.66,0.08],[0.12,1.48,0.1],[0.48,1.34,0.08]],0.075,48);
    const scapShape = new THREE.Shape();
    scapShape.moveTo(-1.42,1.05);
    scapShape.quadraticCurveTo(-1.15,0.75,-1.2,0.18);
    scapShape.quadraticCurveTo(-1.16,-0.25,-0.84,-0.55);
    scapShape.quadraticCurveTo(-0.62,-0.72,-0.42,-0.43);
    scapShape.quadraticCurveTo(-0.1,0.05,0.2,0.55);
    scapShape.lineTo(0.36,0.88);
    scapShape.quadraticCurveTo(-0.42,1.0,-1.42,1.05);
    const scapGeo = new THREE.ExtrudeGeometry(scapShape,{depth:0.14,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:0.035,bevelThickness:0.035});
    const scap = new THREE.Mesh(scapGeo,boneMat); scap.position.z=-0.19; bone.add(scap);
    tube(bone,boneMat,[[-1.28,0.72,-0.03],[-0.82,0.88,-0.02],[-0.28,1.02,-0.02],[0.28,1.28,0.0],[0.55,1.31,0.02]],0.095,48);
    tube(bone,boneMat,[[0.2,1.27,0.0],[0.45,1.45,0.02],[0.65,1.42,0.02]],0.12,24);
    tube(bone,boneMat,[[-0.15,0.9,0.04],[0.12,1.05,0.16],[0.32,1.12,0.28]],0.085,24);
    ellipsoid(bone,boneMat,[0.43,0.79,0.02],[0.18,0.3,0.22],[0,0,-0.28]);
    // Glenoid socket and the two proximal humeral tubercles make the joint landmarks clearer.
    ellipsoid(bone,boneMat,[0.49,0.81,0.13],[0.095,0.205,0.075],[0,0,-0.18]);
    ellipsoid(bone,boneMat,[0.86,0.82,0.02],[0.39,0.40,0.39]);
    ellipsoid(bone,boneMat,[1.13,0.91,0.03],[0.15,0.22,0.18],[0,0,-0.2]);
    ellipsoid(bone,boneMat,[0.66,0.78,0.27],[0.105,0.15,0.12],[0,0,-0.2]);
    tube(bone,boneMat,[[0.94,0.55,0.02],[1.02,0.22,0.02],[1.13,-0.45,0.02],[1.27,-1.3,0.02],[1.34,-1.95,0.02]],0.19,56);
    ellipsoid(bone,boneMat,[1.34,-1.94,0.02],[0.24,0.29,0.23]);

    // Deltoid is shown as three converging fiber regions:
    // anterior (clavicle), middle (acromion), posterior (scapular spine)
    // converging on the deltoid tuberosity of the lateral humeral shaft.
    taperedBundle(muscle,muscleMat,[[0.34,1.49,0.22],[0.48,1.24,0.42],[0.72,0.84,0.58],[0.96,0.38,0.62],[1.19,-0.08,0.55]],0.16);
    taperedBundle(muscle,muscleMat,[[0.48,1.42,0.16],[0.62,1.16,0.43],[0.82,0.78,0.62],[1.02,0.34,0.67],[1.19,-0.08,0.55]],0.17);
    taperedBundle(muscle,muscleMat,[[0.62,1.38,0.08],[0.78,1.12,0.43],[0.94,0.76,0.62],[1.08,0.31,0.66],[1.19,-0.08,0.55]],0.15);
    taperedBundle(muscle,muscleMat,[[0.26,1.18,-0.16],[0.48,1.02,-0.38],[0.75,0.70,-0.58],[0.99,0.29,-0.63],[1.19,-0.08,-0.55]],0.16);
    taperedBundle(muscle,muscleMat,[[0.38,1.22,-0.18],[0.58,1.00,-0.40],[0.82,0.68,-0.59],[1.05,0.27,-0.62],[1.19,-0.08,-0.55]],0.14);
    // Shared distal tendon fans into the deltoid tuberosity on the lateral humeral shaft.
    tube(muscle,tendonMat,[[1.08,0.10,0.48],[1.15,0.00,0.53],[1.22,-0.12,0.49]],0.045,24);

    // Axillary nerve: posterior cord region -> quadrangular space posterior to
    // the surgical neck -> wraps around the neck -> anterior/posterior deltoid branches.
    tube(nerve,nerveMat,[[-0.48,0.78,-0.48],[-0.12,0.65,-0.52],[0.22,0.48,-0.53],[0.55,0.48,-0.5],[0.78,0.62,-0.48],[0.96,0.86,-0.4],[1.02,1.02,-0.22]],0.031,56);
    tube(nerve,nerveMat,[[1.02,1.02,-0.22],[0.94,0.92,0.18],[0.98,0.62,0.48],[1.12,0.28,0.62],[1.2,-0.08,0.58]],0.025,48);
    tube(nerve,nerveMat,[[0.98,0.62,0.48],[0.72,0.94,0.58],[0.54,1.18,0.48],[0.42,1.34,0.32]],0.023,40);
    // Posterior branch supplies the posterior deltoid; the anterior division continues around the neck.
    tube(nerve,nerveMat,[[0.98,0.62,-0.48],[1.08,0.40,-0.57],[1.18,0.12,-0.58],[1.22,-0.12,-0.54]],0.018,36);

    // Posterior circumflex humeral artery accompanies the axillary nerve through
    // the quadrangular space and winds around the surgical neck. The deltoid
    // branch of the thoracoacromial trunk is shown separately anteriorly.
    tube(artery,arteryMat,[[-0.56,0.66,-0.62],[-0.12,0.52,-0.64],[0.28,0.42,-0.62],[0.58,0.47,-0.59],[0.82,0.65,-0.54],[1.0,0.9,-0.42],[1.06,1.05,-0.18]],0.034,56);
    tube(artery,arteryMat,[[1.06,1.05,-0.18],[1.02,0.91,0.18],[1.08,0.58,0.48],[1.2,0.22,0.57],[1.27,-0.12,0.52]],0.028,48);
    tube(artery,arteryMat,[[-1.38,1.58,0.42],[-0.92,1.48,0.48],[-0.45,1.32,0.52],[-0.02,1.15,0.55],[0.36,0.98,0.56],[0.68,0.76,0.58]],0.026,48);
    // Small posterior deltoid branches from the posterior circumflex humeral artery.
    tube(artery,arteryMat,[[1.10,0.52,-0.48],[1.20,0.28,-0.55],[1.25,0.02,-0.53]],0.018,32);

    const grid = new THREE.GridHelper(7,14,0x3b5946,0x2b4033);
    grid.position.y=-2.22; scene.add(grid);
    bone.visible=!!visibleRef.current.attachments;
    muscle.visible=!!visibleRef.current.muscle;
    nerve.visible=!!visibleRef.current.nerve;
    artery.visible=!!visibleRef.current.artery;

    let frame;
    const render=()=>{controls.update();renderer.render(scene,camera);frame=requestAnimationFrame(render);};
    render();
    const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);};
    const observer=new ResizeObserver(resize);observer.observe(el);
    return ()=>{
      cancelAnimationFrame(frame);observer.disconnect();controls.dispose();renderer.dispose();
      if(renderer.domElement.parentNode===el)el.removeChild(renderer.domElement);
      scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());});
    };
  }, []);

  useEffect(()=>{
    if(!layersRef.current)return;
    layersRef.current.bone.visible=!!visible.attachments;
    layersRef.current.muscle.visible=!!visible.muscle;
    layersRef.current.nerve.visible=!!visible.nerve;
    layersRef.current.artery.visible=!!visible.artery;
  },[visible.attachments,visible.muscle,visible.nerve,visible.artery]);

  return <div className="shoulder-3d" ref={host} role="img" aria-label="مجسم تعليمي ثلاثي الأبعاد للكتف يوضح العظام وأجزاء الدالية والعصب الإبطي والشرايين، قابل للتدوير والتكبير"/>;
}
