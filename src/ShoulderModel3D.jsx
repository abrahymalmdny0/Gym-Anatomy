import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Anatomical teaching schematic. Landmarks and pathways are spatially organized
// to explain relationships, but are not a patient-specific or clinically calibrated model.
export default function ShoulderModel3D({ visible, selectedMuscle = 'deltoid' }) {
  const host = useRef(null);
  const visibleRef = useRef(visible);
  const selectedRef = useRef(selectedMuscle);
  const layersRef = useRef(null);
  useEffect(() => { visibleRef.current = visible; }, [visible]);
  useEffect(() => { selectedRef.current = selectedMuscle; if (layersRef.current) Object.entries(layersRef.current.muscles).forEach(([id, group]) => { group.visible = !!visibleRef.current.muscle && id === selectedMuscle; }); }, [selectedMuscle]);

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
    const muscleLayers = { deltoid: muscle };
    ['supraspinatus','infraspinatus','teres-minor','subscapularis','teres-major'].forEach(id => { muscleLayers[id] = new THREE.Group(); scene.add(muscleLayers[id]); });
    scene.add(bone, muscle, nerve, artery);
    layersRef.current = { bone, muscle, muscles: muscleLayers, nerve, artery };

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

    // Deltoid: three anatomical portions with a broad U-shaped proximal origin.
    // All portions converge distally on the deltoid tuberosity at the mid-shaft,
    // not on the surgical neck. Bundles are schematic representations of fiber direction.
    const deltoidInsertion = [1.34, -0.62, 0.20];
    // Clavicular (anterior) portion: inferolateral fibers from the lateral clavicle.
    taperedBundle(muscle,muscleMat,[[0.20,1.55,0.16],[0.42,1.25,0.30],[0.70,0.78,0.38],[1.02,0.12,0.34],deltoidInsertion],0.17);
    taperedBundle(muscle,muscleMat,[[0.34,1.51,0.12],[0.55,1.22,0.31],[0.80,0.76,0.40],[1.10,0.08,0.31],deltoidInsertion],0.17);
    taperedBundle(muscle,muscleMat,[[0.46,1.47,0.08],[0.65,1.18,0.29],[0.90,0.72,0.39],[1.16,0.04,0.27],deltoidInsertion],0.15);
    // Acromial (middle) portion: multipennate fan from the lateral acromion.
    taperedBundle(muscle,muscleMat,[[0.47,1.43,0.18],[0.62,1.16,0.43],[0.82,0.70,0.54],[1.12,0.02,0.39],deltoidInsertion],0.19);
    taperedBundle(muscle,muscleMat,[[0.58,1.43,0.10],[0.73,1.14,0.39],[0.94,0.68,0.52],[1.20,0.00,0.34],deltoidInsertion],0.19);
    taperedBundle(muscle,muscleMat,[[0.68,1.39,0.02],[0.82,1.10,0.34],[1.02,0.64,0.46],[1.25,-0.04,0.26],deltoidInsertion],0.17);
    // Spinal (posterior) portion: inferolateral fibers from the inferior lip of the scapular spine.
    taperedBundle(muscle,muscleMat,[[0.12,1.20,-0.14],[0.38,1.00,-0.34],[0.70,0.62,-0.47],[1.04,0.02,-0.35],deltoidInsertion],0.17);
    taperedBundle(muscle,muscleMat,[[0.30,1.25,-0.16],[0.52,1.02,-0.37],[0.82,0.62,-0.49],[1.14,-0.02,-0.30],deltoidInsertion],0.17);
    taperedBundle(muscle,muscleMat,[[0.46,1.28,-0.12],[0.66,1.02,-0.34],[0.94,0.58,-0.43],[1.23,-0.08,-0.22],deltoidInsertion],0.15);
    // Short common distal tendon ending on the lateral mid-shaft deltoid tuberosity.
    tube(muscle,tendonMat,[[1.15,-0.34,0.28],[1.25,-0.49,0.25],[1.34,-0.62,0.20]],0.052,28);

    // Rotator cuff and adjacent posterior shoulder muscles. Each muscle has its own
    // visibility group so the selected structure is shown without falsely merging layers.
    const cuff = muscleLayers;
    // Supraspinatus: supraspinous fossa to superior facet of greater tubercle.
    taperedBundle(cuff.supraspinatus,muscleMat,[[-1.12,0.88,-0.02],[-0.72,1.02,-0.02],[-0.18,1.04,0.02],[0.34,0.98,0.10],[0.78,0.96,0.16]],0.105);
    taperedBundle(cuff.supraspinatus,muscleMat,[[-0.98,0.72,-0.02],[-0.55,0.91,0.00],[-0.08,0.98,0.04],[0.40,0.95,0.12],[0.80,0.91,0.16]],0.095);
    tube(cuff.supraspinatus,tendonMat,[[0.42,0.97,0.12],[0.62,1.00,0.16],[0.80,0.96,0.16]],0.035,24);
    // Infraspinatus: broad fan from the infraspinous fossa to the middle facet.
    taperedBundle(cuff.infraspinatus,muscleMat,[[-1.15,0.50,-0.12],[-0.70,0.56,-0.16],[-0.20,0.70,-0.20],[0.30,0.79,-0.20],[0.82,0.77,-0.20]],0.14);
    taperedBundle(cuff.infraspinatus,muscleMat,[[-1.05,0.22,-0.12],[-0.62,0.38,-0.18],[-0.15,0.58,-0.22],[0.34,0.72,-0.22],[0.82,0.74,-0.20]],0.14);
    taperedBundle(cuff.infraspinatus,muscleMat,[[-0.92,-0.05,-0.10],[-0.48,0.20,-0.16],[-0.04,0.46,-0.20],[0.40,0.66,-0.22],[0.82,0.70,-0.20]],0.12);
    tube(cuff.infraspinatus,tendonMat,[[0.42,0.78,-0.20],[0.64,0.80,-0.20],[0.82,0.77,-0.20]],0.04,24);
    // Teres minor: narrow band from lateral scapular border to inferior facet.
    taperedBundle(cuff['teres-minor'],muscleMat,[[-0.62,-0.18,-0.12],[-0.22,-0.02,-0.18],[0.20,0.28,-0.22],[0.58,0.57,-0.22],[0.88,0.62,-0.18]],0.075);
    taperedBundle(cuff['teres-minor'],muscleMat,[[-0.56,-0.36,-0.10],[-0.18,-0.16,-0.16],[0.24,0.16,-0.20],[0.62,0.48,-0.20],[0.90,0.58,-0.18]],0.07);
    tube(cuff['teres-minor'],tendonMat,[[0.62,0.58,-0.20],[0.78,0.61,-0.18],[0.90,0.60,-0.18]],0.03,20);
    // Subscapularis: anterior surface of scapula to lesser tubercle.
    taperedBundle(cuff.subscapularis,muscleMat,[[-1.10,0.75,0.00],[-0.70,0.56,0.12],[-0.20,0.40,0.22],[0.28,0.55,0.28],[0.66,0.78,0.30]],0.14);
    taperedBundle(cuff.subscapularis,muscleMat,[[-1.05,0.30,0.00],[-0.62,0.22,0.12],[-0.16,0.24,0.22],[0.28,0.48,0.28],[0.66,0.78,0.30]],0.14);
    taperedBundle(cuff.subscapularis,muscleMat,[[-0.90,-0.18,-0.02],[-0.52,-0.02,0.10],[-0.10,0.16,0.20],[0.30,0.46,0.28],[0.66,0.78,0.30]],0.12);
    tube(cuff.subscapularis,tendonMat,[[0.28,0.53,0.28],[0.48,0.68,0.30],[0.66,0.78,0.30]],0.04,24);
    // Teres major: inferior angle/lateral border to medial lip of intertubercular sulcus.
    taperedBundle(cuff['teres-major'],muscleMat,[[-0.82,-0.48,-0.12],[-0.40,-0.56,-0.02],[0.02,-0.48,0.08],[0.44,-0.28,0.18],[0.92,-0.12,0.20]],0.13);
    taperedBundle(cuff['teres-major'],muscleMat,[[-0.68,-0.62,-0.12],[-0.30,-0.66,-0.02],[0.12,-0.54,0.08],[0.54,-0.30,0.18],[0.94,-0.12,0.20]],0.12);
    tube(cuff['teres-major'],tendonMat,[[0.52,-0.30,0.18],[0.72,-0.20,0.20],[0.94,-0.12,0.20]],0.045,24);

    // Axillary nerve: travels posteriorly through the quadrangular space with
    // the posterior circumflex humeral artery, then winds around the surgical neck.
    // The anterior and posterior divisions are shown separately after the space.
    tube(nerve,nerveMat,[[-0.48,0.48,-0.58],[-0.12,0.42,-0.62],[0.22,0.40,-0.63],[0.52,0.48,-0.60],[0.76,0.66,-0.53],[0.88,0.84,-0.40]],0.031,56);
    // Anterior division: curves around the deep aspect of the surgical neck toward the anterior deltoid.
    tube(nerve,nerveMat,[[0.88,0.84,-0.40],[0.98,0.90,-0.18],[1.02,0.82,0.12],[1.00,0.60,0.38],[1.10,0.28,0.43],[1.22,-0.12,0.38]],0.025,52);
    // Posterior division: supplies posterior deltoid and teres minor, with a cutaneous continuation.
    tube(nerve,nerveMat,[[0.88,0.84,-0.40],[0.78,0.70,-0.58],[0.88,0.42,-0.63],[1.02,0.10,-0.58],[1.12,-0.22,-0.48]],0.022,44);
    tube(nerve,nerveMat,[[0.88,0.70,-0.56],[0.60,0.92,-0.48],[0.42,1.12,-0.34]],0.018,32);

    // Posterior circumflex humeral artery (from the third part of the axillary artery)
    // accompanies the axillary nerve through the quadrangular space and around the neck.
    tube(artery,arteryMat,[[-0.56,0.36,-0.70],[-0.16,0.32,-0.72],[0.22,0.34,-0.70],[0.54,0.45,-0.66],[0.78,0.66,-0.58],[0.94,0.86,-0.42]],0.034,56);
    tube(artery,arteryMat,[[0.94,0.86,-0.42],[1.04,0.90,-0.16],[1.10,0.78,0.16],[1.12,0.48,0.46],[1.24,0.12,0.48]],0.029,52);
    // Deltoid branch of the thoracoacromial trunk approaches from the anterior side.
    tube(artery,arteryMat,[[-1.38,1.58,0.42],[-0.92,1.48,0.48],[-0.45,1.32,0.52],[-0.02,1.15,0.55],[0.36,0.98,0.56],[0.68,0.76,0.58]],0.026,48);
    // Small muscular branches from the posterior circumflex artery fan into the posterior deltoid.
    tube(artery,arteryMat,[[1.08,0.50,-0.48],[1.12,0.26,-0.58],[1.18,-0.02,-0.56],[1.26,-0.30,-0.40]],0.018,36);
    tube(artery,arteryMat,[[1.02,0.42,-0.58],[0.84,0.22,-0.64],[0.72,-0.02,-0.60]],0.016,28);

    const grid = new THREE.GridHelper(7,14,0x3b5946,0x2b4033);
    grid.position.y=-2.22; scene.add(grid);
    bone.visible=!!visibleRef.current.attachments;
    Object.entries(muscleLayers).forEach(([id, group]) => { group.visible = !!visibleRef.current.muscle && id === selectedRef.current; });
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
    Object.entries(layersRef.current.muscles).forEach(([id, group]) => { group.visible = !!visible.muscle && id === selectedMuscle; });
    layersRef.current.nerve.visible=!!visible.nerve;
    layersRef.current.artery.visible=!!visible.artery;
  },[visible.attachments,visible.muscle,visible.nerve,visible.artery,selectedMuscle]);

  return <div className="shoulder-3d" ref={host} role="img" aria-label="مجسم تعليمي ثلاثي الأبعاد للكتف يوضح العظام وأجزاء الدالية والعصب الإبطي والشرايين، قابل للتدوير والتكبير"/>;
}
