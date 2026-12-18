import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

function createFloorTileTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Deep cool slate stone base
  ctx.fillStyle = '#262a30';
  ctx.fillRect(0, 0, size, size);

  const tiles = 2;
  const step = size / tiles;

  for (let row = 0; row < tiles; row++) {
    for (let col = 0; col < tiles; col++) {
      const shade = (row + col) % 2 === 0 ? 41 : 35;
      ctx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 9})`;
      ctx.fillRect(col * step + 4, row * step + 4, step - 8, step - 8);

      // Subtle low-poly diagonal stone facet tint
      ctx.fillStyle = (row + col) % 2 === 0
        ? 'rgba(255, 255, 255, 0.025)'
        : 'rgba(0, 0, 0, 0.045)';
      ctx.beginPath();
      ctx.moveTo(col * step + 4, row * step + 4);
      ctx.lineTo((col + 1) * step - 4, row * step + 4);
      ctx.lineTo(col * step + 4, (row + 1) * step - 4);
      ctx.closePath();
      ctx.fill();

      // Fine matte stone grain
      for (let i = 0; i < 110; i++) {
        const gx = col * step + 6 + ((i * 53 + row * 19) % (step - 12));
        const gy = row * step + 6 + ((i * 37 + col * 29) % (step - 12));
        const alpha = (i % 2 === 0 ? 0.035 : 0.025);
        ctx.fillStyle = i % 2 === 0
          ? `rgba(255, 255, 255, ${alpha})`
          : `rgba(0, 0, 0, ${alpha})`;
        ctx.fillRect(gx, gy, 3, 3);
      }
    }
  }

  // Crisp grout lines
  ctx.strokeStyle = '#181b1f';
  ctx.lineWidth = 6;
  ctx.strokeRect(0, 0, size, size);
  ctx.beginPath();
  ctx.moveTo(step, 0);
  ctx.lineTo(step, size);
  ctx.moveTo(0, step);
  ctx.lineTo(size, step);
  ctx.stroke();

  // Very subtle bevel highlight next to grout
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.lineWidth = 2;
  ctx.strokeRect(4, 4, step - 8, step - 8);
  ctx.strokeRect(step + 4, step + 4, step - 8, step - 8);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 6);
  texture.needsUpdate = true;
  return texture;
}

export function createMirrorRoom(scene, options = {}) {
  const { onBeforeMirrorRender, onAfterMirrorRender } = options;

  const width = 12;
  const depth = 12;
  const height = 4.5;
  const halfW = width * 0.5;
  const halfD = depth * 0.5;

  const roomGroup = new THREE.Group();
  roomGroup.name = 'MirrorRoom';
  scene.add(roomGroup);

  // Floor (matte tiled stone)
  const floorTex = createFloorTileTexture();
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.88,
    metalness: 0.06
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  roomGroup.add(floor);

  // Subtle geometric marker ring around the central clone
  const centerRingMat = new THREE.MeshStandardMaterial({
    color: 0xd8a82e,
    roughness: 0.55,
    metalness: 0.45,
    flatShading: true
  });
  const centerRing = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.65, 16), centerRingMat);
  centerRing.rotation.x = -Math.PI / 2;
  centerRing.position.y = 0.004;
  centerRing.receiveShadow = true;
  roomGroup.add(centerRing);

  const centerDiscMat = new THREE.MeshStandardMaterial({
    color: 0x20242a,
    roughness: 0.82,
    metalness: 0.1
  });
  const centerDisc = new THREE.Mesh(new THREE.CircleGeometry(0.62, 16), centerDiscMat);
  centerDisc.rotation.x = -Math.PI / 2;
  centerDisc.position.y = 0.003;
  centerDisc.receiveShadow = true;
  roomGroup.add(centerDisc);

  // Four full-wall real-time Reflector mirrors
  const mirrorConfigs = [
    { pos: [0, height * 0.5, -halfD], rotY: 0, w: width },          // North (-Z)
    { pos: [0, height * 0.5, halfD], rotY: Math.PI, w: width },     // South (+Z)
    { pos: [-halfW, height * 0.5, 0], rotY: Math.PI / 2, w: depth }, // West (-X)
    { pos: [halfW, height * 0.5, 0], rotY: -Math.PI / 2, w: depth }  // East (+X)
  ];

  const mirrors = [];

  for (const cfg of mirrorConfigs) {
    const mirrorGeo = new THREE.PlaneGeometry(cfg.w, height);
    const mirror = new Reflector(mirrorGeo, {
      clipBias: 0.003,
      textureWidth: 768,
      textureHeight: 768,
      color: 0xd6dce2,
      multisample: 0
    });
    mirror.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    mirror.rotation.y = cfg.rotY;

    const originalOnBeforeRender = mirror.onBeforeRender;
    mirror.onBeforeRender = function (renderer, targetScene, camera, geometry, material, group) {
      if (typeof onBeforeMirrorRender === 'function') {
        onBeforeMirrorRender();
      }
      try {
        originalOnBeforeRender.call(this, renderer, targetScene, camera, geometry, material, group);
      } finally {
        if (typeof onAfterMirrorRender === 'function') {
          onAfterMirrorRender();
        }
      }
    };

    roomGroup.add(mirror);
    mirrors.push(mirror);
  }

  // Dark matte aluminum corner pilasters, baseboard & crown trims
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x1c2025,
    roughness: 0.55,
    metalness: 0.45,
    flatShading: true
  });

  const pillarGeo = new THREE.BoxGeometry(0.14, height, 0.14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pillar = new THREE.Mesh(pillarGeo, trimMat);
      pillar.position.set(sx * (halfW - 0.05), height * 0.5, sz * (halfD - 0.05));
      roomGroup.add(pillar);
    }
  }

  const baseNS = new THREE.BoxGeometry(width, 0.10, 0.08);
  const baseWE = new THREE.BoxGeometry(0.08, 0.10, depth);
  for (const sz of [-1, 1]) {
    const floorTrim = new THREE.Mesh(baseNS, trimMat);
    floorTrim.position.set(0, 0.05, sz * (halfD - 0.03));
    roomGroup.add(floorTrim);

    const topTrim = new THREE.Mesh(baseNS, trimMat);
    topTrim.position.set(0, height - 0.05, sz * (halfD - 0.03));
    roomGroup.add(topTrim);
  }
  for (const sx of [-1, 1]) {
    const floorTrim = new THREE.Mesh(baseWE, trimMat);
    floorTrim.position.set(sx * (halfW - 0.03), 0.05, 0);
    roomGroup.add(floorTrim);

    const topTrim = new THREE.Mesh(baseWE, trimMat);
    topTrim.position.set(sx * (halfW - 0.03), height - 0.05, 0);
    roomGroup.add(topTrim);
  }

  // Ceiling with architectural grid beams & minimalist light panels
  const ceilingMat = new THREE.MeshStandardMaterial({
    color: 0x20242a,
    roughness: 0.92,
    metalness: 0.08
  });
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(width, depth), ceilingMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = height;
  roomGroup.add(ceiling);

  const beamMat = new THREE.MeshStandardMaterial({
    color: 0x171a1f,
    roughness: 0.72,
    metalness: 0.3,
    flatShading: true
  });
  for (const offset of [-3, 0, 3]) {
    const beamX = new THREE.Mesh(new THREE.BoxGeometry(width, 0.12, 0.16), beamMat);
    beamX.position.set(0, height - 0.06, offset);
    roomGroup.add(beamX);

    const beamZ = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, depth), beamMat);
    beamZ.position.set(offset, height - 0.06, 0);
    roomGroup.add(beamZ);
  }

  const panelLightMat = new THREE.MeshStandardMaterial({
    color: 0xfbf8f2,
    emissive: 0xfff5e4,
    emissiveIntensity: 1.5,
    roughness: 0.25,
    metalness: 0.0
  });

  // 4 minimalist rectangular ceiling light panels
  const panelGeo = new THREE.BoxGeometry(2.2, 0.04, 0.48);
  for (const px of [-3, 3]) {
    for (const pz of [-3, 3]) {
      const panel = new THREE.Mesh(panelGeo, panelLightMat);
      panel.position.set(px, height - 0.03, pz);
      roomGroup.add(panel);
    }
  }

  // Central geometric halo light above the clone
  const halo = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.045, 6, 8), panelLightMat);
  halo.rotation.x = Math.PI / 2;
  halo.position.set(0, height - 0.08, 0);
  roomGroup.add(halo);

  // Lighting setup tuned for crisp low-poly face facets & clear mirror reflections
  const hemiLight = new THREE.HemisphereLight(0xf3f6ff, 0x3b3f47, 1.35);
  hemiLight.position.set(0, height, 0);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.25);
  keyLight.position.set(3.4, 4.2, 4.1);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 16;
  keyLight.shadow.camera.left = -5.5;
  keyLight.shadow.camera.right = 5.5;
  keyLight.shadow.camera.top = 5.5;
  keyLight.shadow.camera.bottom = -5.5;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.02;
  keyLight.shadow.radius = 2.5;
  scene.add(keyLight);

  const backFill = new THREE.DirectionalLight(0xdce8ff, 1.0);
  backFill.position.set(-3.8, 3.2, -3.6);
  scene.add(backFill);

  const frontFaceFill = new THREE.PointLight(0xfff6ee, 5.2, 11, 1.6);
  frontFaceFill.position.set(0, 2.35, 2.75);
  scene.add(frontFaceFill);

  const rearMirrorFill = new THREE.PointLight(0xedf2ff, 3.8, 10, 1.6);
  rearMirrorFill.position.set(0, 2.35, -3.1);
  scene.add(rearMirrorFill);

  return {
    bounds: {
      minX: -halfW,
      maxX: halfW,
      minZ: -halfD,
      maxZ: halfD,
      minY: 0,
      maxY: height,
      width,
      depth,
      height
    },
    mirrors,
    colliders: [
      { type: 'cylinder', x: 0, z: 0, radius: 0.40, height: 1.72 }
    ]
  };
}
