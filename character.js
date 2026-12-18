import * as THREE from 'three';

function createFaceTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Soft fair cool-warm skin base
  ctx.fillStyle = '#e2beb1';
  ctx.fillRect(0, 0, size, size);

  // Subtle luminous center-face radial glow
  const centerGlow = ctx.createRadialGradient(
    size * 0.5, size * 0.46, size * 0.08,
    size * 0.5, size * 0.5, size * 0.56
  );
  centerGlow.addColorStop(0, 'rgba(252, 226, 214, 0.42)');
  centerGlow.addColorStop(0.62, 'rgba(218, 178, 165, 0.08)');
  centerGlow.addColorStop(1, 'rgba(176, 134, 124, 0.36)');
  ctx.fillStyle = centerGlow;
  ctx.fillRect(0, 0, size, size);

  // Soft rosy-peach blush on cheeks & subtle warmth across nose bridge
  for (const sx of [0.27, 0.73]) {
    const blush = ctx.createRadialGradient(
      size * sx, size * 0.565, 6,
      size * sx, size * 0.565, size * 0.165
    );
    blush.addColorStop(0, 'rgba(214, 136, 126, 0.30)');
    blush.addColorStop(1, 'rgba(214, 136, 126, 0)');
    ctx.fillStyle = blush;
    ctx.fillRect(0, 0, size, size);
  }

  // Soft nose shading & bridge highlight
  const noseSideL = ctx.createLinearGradient(size * 0.415, 0, size * 0.478, 0);
  noseSideL.addColorStop(0, 'rgba(165, 118, 108, 0)');
  noseSideL.addColorStop(0.65, 'rgba(165, 118, 108, 0.18)');
  noseSideL.addColorStop(1, 'rgba(165, 118, 108, 0)');
  ctx.fillStyle = noseSideL;
  ctx.fillRect(size * 0.41, size * 0.42, size * 0.075, size * 0.18);

  const noseSideR = ctx.createLinearGradient(size * 0.522, 0, size * 0.585, 0);
  noseSideR.addColorStop(0, 'rgba(165, 118, 108, 0)');
  noseSideR.addColorStop(0.35, 'rgba(165, 118, 108, 0.18)');
  noseSideR.addColorStop(1, 'rgba(165, 118, 108, 0)');
  ctx.fillStyle = noseSideR;
  ctx.fillRect(size * 0.515, size * 0.42, size * 0.075, size * 0.18);

  ctx.fillStyle = 'rgba(255, 238, 228, 0.42)';
  ctx.beginPath();
  ctx.ellipse(size * 0.5, size * 0.515, size * 0.015, size * 0.072, 0, 0, Math.PI * 2);
  ctx.fill();

  // Soft tip blush & tiny subtle nostril accents
  const tipGlow = ctx.createRadialGradient(size * 0.5, size * 0.585, 2, size * 0.5, size * 0.585, 22);
  tipGlow.addColorStop(0, 'rgba(218, 152, 140, 0.30)');
  tipGlow.addColorStop(1, 'rgba(218, 152, 140, 0)');
  ctx.fillStyle = tipGlow;
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.585, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(128, 86, 80, 0.36)';
  ctx.beginPath();
  ctx.ellipse(size * 0.474, size * 0.606, 8, 3.6, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(size * 0.526, size * 0.606, 8, 3.6, -0.25, 0, Math.PI * 2);
  ctx.fill();

  // Subtle eyeshadow wash framing almond eyes
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(size * 0.5, 0);
    ctx.scale(side, 1);

    const ex = size * 0.192;
    const ey = size * 0.436;

    const shadow = ctx.createRadialGradient(ex, ey - 10, 6, ex, ey - 4, 62);
    shadow.addColorStop(0, 'rgba(164, 114, 104, 0.34)');
    shadow.addColorStop(0.6, 'rgba(164, 114, 104, 0.12)');
    shadow.addColorStop(1, 'rgba(164, 114, 104, 0)');
    ctx.fillStyle = shadow;
    ctx.fillRect(size * 0.05, ey - 60, size * 0.30, 92);

    // Thin softly arched eyebrows matching chestnut hair
    const browGrad = ctx.createLinearGradient(size * 0.075, ey - 48, size * 0.325, ey - 48);
    browGrad.addColorStop(0, 'rgba(116, 84, 70, 0.65)');
    browGrad.addColorStop(0.45, 'rgba(98, 70, 58, 0.92)');
    browGrad.addColorStop(1, 'rgba(104, 76, 62, 0.72)');
    ctx.fillStyle = browGrad;
    ctx.beginPath();
    ctx.moveTo(size * 0.072, ey - 42);
    ctx.quadraticCurveTo(size * 0.175, ey - 68, size * 0.312, ey - 46);
    ctx.quadraticCurveTo(size * 0.332, ey - 39, size * 0.338, ey - 34);
    ctx.quadraticCurveTo(size * 0.235, ey - 50, size * 0.170, ey - 50);
    ctx.quadraticCurveTo(size * 0.110, ey - 49, size * 0.070, ey - 33);
    ctx.closePath();
    ctx.fill();

    // Sclera (slightly warm soft ivory)
    ctx.fillStyle = '#efe7e2';
    ctx.beginPath();
    ctx.moveTo(size * 0.088, ey + 9);
    ctx.quadraticCurveTo(size * 0.184, ey - 26, size * 0.300, ey - 7);
    ctx.quadraticCurveTo(size * 0.194, ey + 30, size * 0.088, ey + 9);
    ctx.closePath();
    ctx.fill();

    // Clip iris & eyelid shade inside sclera
    ctx.save();
    ctx.clip();

    const ix = size * 0.184;
    const iy = ey + 2;
    const irisGrad = ctx.createRadialGradient(ix, iy, 3, ix, iy, 28);
    irisGrad.addColorStop(0, '#181414');
    irisGrad.addColorStop(0.38, '#262020');
    irisGrad.addColorStop(0.66, '#4b4749');
    irisGrad.addColorStop(0.92, '#2d2829');
    irisGrad.addColorStop(1, '#1b1616');
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.ellipse(ix, iy, 27, 23, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft catchlight highlight
    ctx.fillStyle = 'rgba(255, 250, 246, 0.85)';
    ctx.beginPath();
    ctx.arc(ix - 8, iy - 6, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 250, 246, 0.42)';
    ctx.beginPath();
    ctx.arc(ix + 7, iy + 6, 2.4, 0, Math.PI * 2);
    ctx.fill();

    // Delicate upper lid shadow across top edge of sclera
    const topLidShadow = ctx.createLinearGradient(0, ey - 26, 0, ey - 2);
    topLidShadow.addColorStop(0, 'rgba(30, 20, 18, 0.48)');
    topLidShadow.addColorStop(1, 'rgba(30, 20, 18, 0)');
    ctx.fillStyle = topLidShadow;
    ctx.fillRect(size * 0.08, ey - 28, size * 0.24, 30);

    ctx.restore();

    // Sleek dark winged eyeliner
    ctx.fillStyle = '#1e1615';
    ctx.beginPath();
    ctx.moveTo(size * 0.082, ey + 10);
    ctx.quadraticCurveTo(size * 0.184, ey - 31, size * 0.308, ey - 9);
    ctx.lineTo(size * 0.334, ey - 16);
    ctx.quadraticCurveTo(size * 0.312, ey - 2, size * 0.296, ey + 0);
    ctx.quadraticCurveTo(size * 0.184, ey - 19, size * 0.090, ey + 10);
    ctx.closePath();
    ctx.fill();

    // Soft outer lower lash shadow
    ctx.strokeStyle = 'rgba(78, 56, 52, 0.38)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(size * 0.118, ey + 16);
    ctx.quadraticCurveTo(size * 0.206, ey + 24, size * 0.292, ey + 2);
    ctx.stroke();

    ctx.restore();
  }

  // Natural fuller coral-rose lips
  const my = size * 0.720;

  // Soft warm under-lip dimple
  const underLip = ctx.createRadialGradient(size * 0.5, my + 40, 4, size * 0.5, my + 40, 46);
  underLip.addColorStop(0, 'rgba(154, 108, 102, 0.28)');
  underLip.addColorStop(1, 'rgba(154, 108, 102, 0)');
  ctx.fillStyle = underLip;
  ctx.fillRect(size * 0.36, my + 24, size * 0.28, 38);

  // Lower lip
  const lowerLipGrad = ctx.createLinearGradient(0, my, 0, my + 34);
  lowerLipGrad.addColorStop(0, '#a86056');
  lowerLipGrad.addColorStop(0.5, '#c4796c');
  lowerLipGrad.addColorStop(1, '#a65d54');
  ctx.fillStyle = lowerLipGrad;
  ctx.beginPath();
  ctx.moveTo(size * 0.360, my + 2);
  ctx.quadraticCurveTo(size * 0.432, my + 34, size * 0.5, my + 34);
  ctx.quadraticCurveTo(size * 0.568, my + 34, size * 0.640, my + 2);
  ctx.quadraticCurveTo(size * 0.5, my + 7, size * 0.360, my + 2);
  ctx.closePath();
  ctx.fill();

  // Upper lip with crisp soft cupid's bow
  const upperLipGrad = ctx.createLinearGradient(0, my - 24, 0, my + 6);
  upperLipGrad.addColorStop(0, '#9e564e');
  upperLipGrad.addColorStop(1, '#b6695e');
  ctx.fillStyle = upperLipGrad;
  ctx.beginPath();
  ctx.moveTo(size * 0.354, my + 2);
  ctx.quadraticCurveTo(size * 0.432, my - 19, size * 0.474, my - 18);
  ctx.quadraticCurveTo(size * 0.5, my - 10, size * 0.526, my - 18);
  ctx.quadraticCurveTo(size * 0.568, my - 19, size * 0.646, my + 2);
  ctx.quadraticCurveTo(size * 0.5, my + 7, size * 0.354, my + 2);
  ctx.closePath();
  ctx.fill();

  // Natural lip parting line
  ctx.strokeStyle = 'rgba(78, 36, 32, 0.72)';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(size * 0.358, my + 2);
  ctx.quadraticCurveTo(size * 0.445, my + 5, size * 0.5, my + 4);
  ctx.quadraticCurveTo(size * 0.555, my + 5, size * 0.642, my + 2);
  ctx.stroke();

  // Subtle satin highlight on lower lip
  ctx.fillStyle = 'rgba(255, 214, 206, 0.38)';
  ctx.beginPath();
  ctx.ellipse(size * 0.5, my + 19, size * 0.056, size * 0.010, 0, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createHairTexture() {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Rich chestnut brown vertical gradient (dark roots → warm silky brown mid-lengths)
  const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
  baseGrad.addColorStop(0, '#2e1b13');
  baseGrad.addColorStop(0.14, '#4d3020');
  baseGrad.addColorStop(0.45, '#68432b');
  baseGrad.addColorStop(0.78, '#533320');
  baseGrad.addColorStop(1, '#341e13');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // Soft silky vertical strands
  for (let i = 0; i < 220; i++) {
    const x = (i / 220) * w + Math.sin(i * 11.3) * 2.0;
    const isLight = i % 3 === 0;
    ctx.strokeStyle = isLight
      ? `rgba(154, 106, 68, ${0.15 + (i % 4) * 0.035})`
      : `rgba(34, 18, 12, ${0.15 + (i % 5) * 0.03})`;
    ctx.lineWidth = 1.0 + (i % 3) * 0.65;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(
      x + Math.sin(i * 0.65) * 5, h * 0.34,
      x - Math.sin(i * 0.8) * 6, h * 0.68,
      x + Math.cos(i * 1.1) * 4, h
    );
    ctx.stroke();
  }

  // Soft specular crown sheen band
  const sheen = ctx.createLinearGradient(0, h * 0.08, 0, h * 0.28);
  sheen.addColorStop(0, 'rgba(205, 152, 110, 0)');
  sheen.addColorStop(0.5, 'rgba(205, 152, 110, 0.22)');
  sheen.addColorStop(1, 'rgba(205, 152, 110, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.needsUpdate = true;
  return texture;
}

function createJerseyTexture() {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Olive green jersey base
  ctx.fillStyle = '#3c4824';
  ctx.fillRect(0, 0, w, h);

  // Subtle low-poly tonal fabric panels
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(92, 108, 52, 0.11)' : 'rgba(26, 32, 14, 0.12)';
    const x0 = (i * 83) % w;
    const y0 = (i * 47) % h;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0 + 115, y0 + 28);
    ctx.lineTo(x0 + 48, y0 + 135);
    ctx.closePath();
    ctx.fill();
  }

  const cx = w * 0.5;

  // Flush yellow collar trim band along front V-neck (u = 0.5, top v = 1)
  ctx.strokeStyle = '#dfb030';
  ctx.lineWidth = 28;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 86, -4);
  ctx.lineTo(cx, 62);
  ctx.lineTo(cx + 86, -4);
  ctx.stroke();

  // Golden-yellow retro sports chest stripe + lettering (sized cleanly between hair locks)
  ctx.fillStyle = '#dfb030';
  ctx.fillRect(cx - 84, 240, 168, 9);
  ctx.fillRect(cx - 84, 314, 168, 7);

  ctx.save();
  ctx.fillStyle = '#dfb030';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BRASIL', cx, 281);
  ctx.restore();

  // Subtle vintage jersey crease line across letters
  ctx.fillStyle = '#3c4824';
  ctx.fillRect(cx - 90, 279, 180, 3);

  // Subtle back number 10 (at rear seam u = 0 / 1)
  ctx.fillStyle = 'rgba(223, 176, 48, 0.88)';
  ctx.font = 'bold 82px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('10', 0, 245);
  ctx.fillText('10', w, 245);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function createTattooArmTexture() {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Matching warm-fair skin base
  ctx.fillStyle = '#e0bbb0';
  ctx.fillRect(0, 0, w, h);

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, 'rgba(248, 218, 206, 0.22)');
  grad.addColorStop(1, 'rgba(176, 136, 126, 0.22)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Soft grey/charcoal botanical & fine-line abstract sleeve tattoo
  ctx.save();
  ctx.strokeStyle = 'rgba(48, 42, 46, 0.44)';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (let i = 0; i < 7; i++) {
    const px = 30 + ((i * 41) % 196);
    const py = 35 + ((i * 53) % 190);
    const g = ctx.createRadialGradient(px, py, 2, px, py, 32);
    g.addColorStop(0, 'rgba(54, 48, 54, 0.22)');
    g.addColorStop(1, 'rgba(54, 48, 54, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  ctx.lineWidth = 2.4;
  for (const offset of [16, 98, 178]) {
    ctx.beginPath();
    ctx.moveTo(offset, 12);
    ctx.bezierCurveTo(offset + 34, 68, offset - 26, 132, offset + 22, 198);
    ctx.bezierCurveTo(offset + 36, 224, offset + 4, 240, offset + 12, 250);
    ctx.stroke();
  }

  const petals = [
    [52, 68, 0.45, 21], [112, 92, -0.5, 20], [170, 62, 0.35, 22],
    [76, 146, -0.45, 22], [192, 138, 0.55, 20], [134, 186, -0.25, 19],
    [42, 184, 0.5, 18], [220, 92, -0.55, 17], [150, 124, 0.6, 18]
  ];
  ctx.lineWidth = 1.9;
  for (const [lx, ly, rot, len] of petals) {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.fillStyle = 'rgba(52, 46, 52, 0.14)';
    ctx.beginPath();
    ctx.moveTo(0, -len);
    ctx.quadraticCurveTo(len * 0.54, 0, 0, len);
    ctx.quadraticCurveTo(-len * 0.54, 0, 0, -len);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -len * 0.72);
    ctx.lineTo(0, len * 0.72);
    ctx.stroke();
    ctx.restore();
  }

  ctx.strokeStyle = 'rgba(42, 36, 40, 0.48)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.arc(128, 214, 10, 0.2, Math.PI * 1.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(128, 202);
  ctx.lineTo(128, 226);
  ctx.stroke();
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

function buildLoftGeometry(rings, options = {}) {
  const {
    segments = rings[0].pts.length,
    closed = true,
    planarFrontUV = false,
    uvBounds = null,
    torsoUV = false
  } = options;

  const positions = [];
  const uvs = [];

  const getPos = (ring, j) => {
    const idx = closed ? j % segments : j;
    const p = ring.pts[idx];
    return [p[0], p[2] !== undefined ? p[2] : ring.y, p[1]];
  };

  const getUV = (p, i, j) => {
    if (planarFrontUV && uvBounds) {
      const u = THREE.MathUtils.clamp((p[0] - uvBounds.minX) / (uvBounds.maxX - uvBounds.minX), 0, 1);
      const v = THREE.MathUtils.clamp((p[1] - uvBounds.minY) / (uvBounds.maxY - uvBounds.minY), 0, 1);
      return [u, v];
    }
    if (torsoUV) {
      const angle = Math.atan2(p[0], p[2]);
      const u = 0.5 + angle / (Math.PI * 2);
      const v = i / (rings.length - 1);
      return [u, v];
    }
    return [j / segments, i / (rings.length - 1)];
  };

  const colCount = closed ? segments : segments - 1;

  for (let i = 0; i < rings.length - 1; i++) {
    const r0 = rings[i];
    const r1 = rings[i + 1];

    for (let j = 0; j < colCount; j++) {
      const a = getPos(r0, j);
      const b = getPos(r0, j + 1);
      const c = getPos(r1, j + 1);
      const d = getPos(r1, j);

      const uvA = getUV(a, i, j);
      const uvB = getUV(b, i, j + 1);
      const uvC = getUV(c, i + 1, j + 1);
      const uvD = getUV(d, i + 1, j);

      if (torsoUV) {
        const vals = [uvA[0], uvB[0], uvC[0], uvD[0]];
        const minU = Math.min(...vals);
        const maxU = Math.max(...vals);
        if (maxU - minU > 0.5) {
          if (uvA[0] < 0.5) uvA[0] += 1;
          if (uvB[0] < 0.5) uvB[0] += 1;
          if (uvC[0] < 0.5) uvC[0] += 1;
          if (uvD[0] < 0.5) uvD[0] += 1;
        }
      }

      positions.push(
        ...a, ...b, ...c,
        ...a, ...c, ...d
      );
      uvs.push(
        ...uvA, ...uvB, ...uvC,
        ...uvA, ...uvC, ...uvD
      );
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

function createOvalRing(y, rx, rz, segments, modifier) {
  const pts = [];
  for (let j = 0; j < segments; j++) {
    const theta = (j / segments) * Math.PI * 2;
    let x = Math.sin(theta) * rx;
    let z = Math.cos(theta) * rz;
    if (modifier) {
      const out = modifier(theta, x, z);
      x = out[0];
      z = out[1];
    }
    pts.push([x, z]);
  }
  return { y, pts };
}

function createHeadGeometry() {
  const segments = 14;
  const specs = [
    { y: -0.118, rx: 0.024, rz: 0.032, chin: 0.012 },
    { y: -0.094, rx: 0.056, rz: 0.068, chin: 0.016 },
    { y: -0.056, rx: 0.079, rz: 0.086, lip: 0.012 },
    { y: -0.018, rx: 0.090, rz: 0.092, cheek: 0.008, noseBase: 0.006 },
    { y: 0.022, rx: 0.094, rz: 0.094, eyeIndent: 0.004 },
    { y: 0.062, rx: 0.090, rz: 0.092, brow: 0.005 },
    { y: 0.104, rx: 0.078, rz: 0.086 },
    { y: 0.130, rx: 0.048, rz: 0.056 },
    { y: 0.138, rx: 0.008, rz: 0.010 }
  ];

  const rings = specs.map((s) =>
    createOvalRing(s.y, s.rx, s.rz, segments, (theta, x, z) => {
      const front = Math.max(0, Math.cos(theta));
      const side = Math.abs(Math.sin(theta));
      if (front > 0.2) {
        if (s.chin) z += s.chin * Math.pow(front, 2.0);
        if (s.lip) z += s.lip * Math.pow(front, 3.6);
        if (s.noseBase) z += s.noseBase * Math.pow(front, 3.2);
        if (s.brow) z += s.brow * Math.pow(front, 2.2);
        if (s.eyeIndent) z -= s.eyeIndent * Math.pow(Math.sin(Math.min(1, side * 1.4)), 1.6) * front;
        if (s.cheek) {
          x += Math.sign(x) * s.cheek * side * front;
          z += s.cheek * 0.4 * side * front;
        }
      }
      if (Math.cos(theta) < -0.25) {
        z *= 0.94;
      }
      return [x, z];
    })
  );

  // Exact 1:1 planar UV mapping synchronized with createFaceTexture()
  return buildLoftGeometry(rings, {
    segments,
    closed: true,
    planarFrontUV: true,
    uvBounds: { minX: -0.096, maxX: 0.096, minY: -0.120, maxY: 0.128 }
  });
}

function createNoseGeometry() {
  const geo = new THREE.BufferGeometry();
  const top = [0, 0.028, 0.096];
  const tip = [0, -0.016, 0.115];
  const bottom = [0, -0.026, 0.100]; // gently angled forward, NOT flat underside
  const left = [-0.016, -0.019, 0.096];
  const right = [0.016, -0.019, 0.096];
  const topL = [-0.010, 0.024, 0.091];
  const topR = [0.010, 0.024, 0.091];

  const verts = [
    ...top, ...left, ...tip,
    ...top, ...tip, ...right,
    ...left, ...bottom, ...tip,
    ...tip, ...bottom, ...right,
    ...top, ...topL, ...left,
    ...top, ...right, ...topR
  ];

  // Sample warm nose region from face texture
  const uvs = [];
  for (let i = 0; i < verts.length / 3; i++) {
    const x = verts[i * 3];
    const y = verts[i * 3 + 1];
    uvs.push(
      THREE.MathUtils.clamp(0.5 + x * 3.6, 0.43, 0.57),
      THREE.MathUtils.clamp(0.49 + y * 3.2, 0.39, 0.57)
    );
  }

  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

// Custom sculpted hair cap whose front hairline ALWAYS stays high above eyebrows & eyes
function createHairCapGeometry() {
  const segments = 16;
  const rows = 5;
  const rings = [];

  for (let r = 0; r <= rows; r++) {
    const t = r / rows; // 0 = bottom hairline, 1 = crown center part
    const pts = [];

    for (let j = 0; j < segments; j++) {
      const theta = (j / segments) * Math.PI * 2; // 0 = front (+Z), PI = back (-Z)
      const cosT = Math.cos(theta);
      const absSin = Math.abs(Math.sin(theta));
      const frontFactor = Math.max(0, cosT);

      // Exact bottom hairline height around the skull (HIGH at forehead center, low at back nape)
      let yBottom;
      if (cosT > 0.35) {
        // Forehead arch: center part (+0.106) tapering gently down to temples (+0.072)
        const f = (cosT - 0.35) / 0.65;
        yBottom = THREE.MathUtils.lerp(0.068, 0.106, Math.pow(f, 0.85));
      } else if (cosT > -0.25) {
        // Sides beside temples/ears
        const f = (cosT + 0.25) / 0.60;
        yBottom = THREE.MathUtils.lerp(-0.045, 0.068, f);
      } else {
        // Full back of skull down to nape
        const f = (cosT + 1.0) / 0.75;
        yBottom = THREE.MathUtils.lerp(-0.122, -0.045, f);
      }

      const yTop = 0.148;
      // Smooth dome arch from hairline up to top center
      const arch = Math.sin(t * Math.PI * 0.5);
      let y = THREE.MathUtils.lerp(yBottom, yTop, Math.pow(arch, 0.88));

      // Subtle center-part dip right along the top middle hairline
      if (absSin < 0.25 && frontFactor > 0.1) {
        const partDepth = (1 - absSin / 0.25) * 0.009 * t;
        y -= partDepth;
      }

      // Compute clean radial contour larger than head geometry (zero Z-fighting!)
      const skullRadiusX = THREE.MathUtils.lerp(0.104, 0.012, Math.pow(t, 1.85));
      const skullRadiusZ = THREE.MathUtils.lerp(0.106, 0.014, Math.pow(t, 1.85));

      let rx = skullRadiusX;
      let rz = skullRadiusZ;

      // Extra fullness along crown sides & back
      if (cosT < 0.4) {
        rx *= 1.05;
        rz *= 1.04;
      }
      if (yBottom < 0 && t < 0.35) {
        // Taper gently back into nape/neck
        rx *= 0.94 + t * 0.25;
      }

      // Keep hairline sitting slightly forward/proud of skin
      const x = Math.sin(theta) * rx;
      const z = Math.cos(theta) * rz - 0.004;

      pts.push([x, z, y]);
    }
    rings.push({ y: 0, pts });
  }

  return buildLoftGeometry(rings, { segments, closed: true });
}

function createHairRibbonGeometry(spinePoints, widths, sideVectors) {
  const positions = [];
  const uvs = [];
  const count = spinePoints.length;

  const leftPts = [];
  const rightPts = [];

  for (let i = 0; i < count; i++) {
    const p = spinePoints[i];
    const side = sideVectors[i].clone().normalize();
    const halfW = widths[i] * 0.5;
    leftPts.push(p.clone().addScaledVector(side, -halfW));
    rightPts.push(p.clone().addScaledVector(side, halfW));
  }

  for (let i = 0; i < count - 1; i++) {
    const a = leftPts[i];
    const b = rightPts[i];
    const c = rightPts[i + 1];
    const d = leftPts[i + 1];

    const v0 = i / (count - 1);
    const v1 = (i + 1) / (count - 1);

    positions.push(
      a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z,
      a.x, a.y, a.z, c.x, c.y, c.z, d.x, d.y, d.z
    );
    uvs.push(
      0, 1 - v0, 1, 1 - v0, 1, 1 - v1,
      0, 1 - v0, 1, 1 - v1, 0, 1 - v1
    );
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

function createTorsoGeometry() {
  const segments = 12;
  const specs = [
    { y: 0.90, rx: 0.138, rz: 0.094 },
    { y: 0.98, rx: 0.126, rz: 0.088 },
    { y: 1.07, rx: 0.118, rz: 0.085 },
    { y: 1.18, rx: 0.138, rz: 0.102, bust: 0.017 },
    { y: 1.29, rx: 0.156, rz: 0.094, bust: 0.008 },
    { y: 1.365, rx: 0.162, rz: 0.084 },
    { y: 1.402, rx: 0.106, rz: 0.068 }
  ];

  const rings = specs.map((s) =>
    createOvalRing(s.y, s.rx, s.rz, segments, (theta, x, z) => {
      const front = Math.max(0, Math.cos(theta));
      if (s.bust && front > 0.2) {
        z += s.bust * Math.pow(front, 1.8);
      }
      return [x, z];
    })
  );

  return buildLoftGeometry(rings, { segments, closed: true, torsoUV: true });
}

function createSculptedHand(mats, side) {
  const hand = new THREE.Group();

  // Tapered soft low-poly palm
  const palmGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.068, 6).toNonIndexed();
  palmGeo.computeVertexNormals();
  const palm = new THREE.Mesh(palmGeo, mats.skin);
  palm.scale.set(0.62, 1.0, 1.18);
  palm.position.set(0, -0.032, 0);
  palm.castShadow = true;
  hand.add(palm);

  // Subtle curved low-poly fingers (2 grouped wedges for clean indie silhouette)
  const f1Geo = new THREE.CylinderGeometry(0.013, 0.019, 0.060, 5).toNonIndexed();
  f1Geo.computeVertexNormals();
  const f1 = new THREE.Mesh(f1Geo, mats.skin);
  f1.scale.set(0.62, 1.0, 1.05);
  f1.position.set(side * -0.006, -0.086, 0.012);
  f1.rotation.z = side * -0.14;
  f1.rotation.x = 0.08;
  f1.castShadow = true;
  hand.add(f1);

  const f2Geo = new THREE.CylinderGeometry(0.011, 0.017, 0.054, 5).toNonIndexed();
  f2Geo.computeVertexNormals();
  const f2 = new THREE.Mesh(f2Geo, mats.skin);
  f2.scale.set(0.62, 1.0, 0.95);
  f2.position.set(side * -0.005, -0.082, -0.014);
  f2.rotation.z = side * -0.14;
  f2.rotation.x = -0.06;
  f2.castShadow = true;
  hand.add(f2);

  // Natural angled thumb
  const thumbGeo = new THREE.CylinderGeometry(0.009, 0.012, 0.044, 5).toNonIndexed();
  thumbGeo.computeVertexNormals();
  const thumb = new THREE.Mesh(thumbGeo, mats.skin);
  thumb.position.set(0, -0.038, 0.034);
  thumb.rotation.x = 0.52;
  hand.add(thumb);

  return hand;
}

function createSneaker(mats) {
  const shoe = new THREE.Group();

  const sole = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.028, 0.222), mats.sole);
  sole.position.set(0, 0.014, 0.030);
  sole.castShadow = true;
  sole.receiveShadow = true;
  shoe.add(sole);

  const upper = new THREE.Mesh(new THREE.BoxGeometry(0.084, 0.054, 0.180), mats.shoeUpper);
  upper.position.set(0, 0.050, 0.014);
  upper.castShadow = true;
  shoe.add(upper);

  const toe = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.036, 0.068), mats.shoeUpper);
  toe.position.set(0, 0.042, 0.106);
  toe.castShadow = true;
  shoe.add(toe);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.017, 0.106), mats.oliveFlat);
  stripe.position.set(0, 0.046, 0.022);
  shoe.add(stripe);

  const heelTab = new THREE.Mesh(new THREE.BoxGeometry(0.050, 0.020, 0.016), mats.yellowTrim);
  heelTab.position.set(0, 0.070, -0.070);
  shoe.add(heelTab);

  return shoe;
}

// Helper to orient a limb group cleanly from a start point toward an end point
function aimLocalMinusY(group, targetDir) {
  const dir = targetDir.clone().normalize();
  group.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
}

export function createCharacter(options = {}) {
  const { isPlayer = false, pose = isPlayer ? 'idle' : 'reference' } = options;

  const root = new THREE.Group();
  root.name = isPlayer ? 'PlayerCharacter' : 'CloneCharacter';

  const faceTex = createFaceTexture();
  const hairTex = createHairTexture();
  const jerseyTex = createJerseyTexture();
  const tattooTex = createTattooArmTexture();

  // Subtle warm emissive bounce kills harsh pitch-black dead-triangle shadows in flatShading
  const mats = {
    skin: new THREE.MeshStandardMaterial({
      color: 0xe2beb1,
      emissive: 0x38241e,
      emissiveIntensity: 0.28,
      roughness: 0.78,
      metalness: 0.02,
      flatShading: true
    }),
    face: new THREE.MeshStandardMaterial({
      map: faceTex,
      emissive: 0x32221e,
      emissiveIntensity: 0.24,
      roughness: 0.76,
      metalness: 0.02,
      flatShading: true
    }),
    hair: new THREE.MeshStandardMaterial({
      map: hairTex,
      emissive: 0x24140c,
      emissiveIntensity: 0.34,
      roughness: 0.68,
      metalness: 0.06,
      flatShading: true,
      side: THREE.DoubleSide
    }),
    jersey: new THREE.MeshStandardMaterial({
      map: jerseyTex,
      emissive: 0x101408,
      emissiveIntensity: 0.18,
      roughness: 0.86,
      metalness: 0.02,
      flatShading: true
    }),
    oliveFlat: new THREE.MeshStandardMaterial({
      color: 0x3c4824,
      emissive: 0x101408,
      emissiveIntensity: 0.18,
      roughness: 0.86,
      metalness: 0.02,
      flatShading: true
    }),
    yellowTrim: new THREE.MeshStandardMaterial({
      color: 0xdfb030,
      emissive: 0x2c2004,
      emissiveIntensity: 0.18,
      roughness: 0.72,
      metalness: 0.04,
      flatShading: true
    }),
    pants: new THREE.MeshStandardMaterial({
      color: 0x202328,
      roughness: 0.9,
      metalness: 0.02,
      flatShading: true
    }),
    sole: new THREE.MeshStandardMaterial({
      color: 0xd8d2c5,
      roughness: 0.85,
      flatShading: true
    }),
    shoeUpper: new THREE.MeshStandardMaterial({
      color: 0x2c3035,
      roughness: 0.82,
      flatShading: true
    }),
    gold: new THREE.MeshStandardMaterial({
      color: 0xe3ca84,
      emissive: 0x3b2c0c,
      emissiveIntensity: 0.25,
      roughness: 0.26,
      metalness: 0.88,
      flatShading: true
    }),
    bracelet: new THREE.MeshStandardMaterial({
      color: 0xc9a89a,
      emissive: 0x2a1c16,
      emissiveIntensity: 0.2,
      roughness: 0.76,
      metalness: 0.04,
      flatShading: true
    }),
    tattooArm: new THREE.MeshStandardMaterial({
      map: tattooTex,
      emissive: 0x34221d,
      emissiveIntensity: 0.24,
      roughness: 0.78,
      metalness: 0.02,
      flatShading: true
    })
  };

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // Pelvis / dark trousers
  const pelvisGeo = new THREE.CylinderGeometry(0.138, 0.136, 0.165, 10).toNonIndexed();
  pelvisGeo.computeVertexNormals();
  const pelvis = new THREE.Mesh(pelvisGeo, mats.pants);
  pelvis.scale.set(1.02, 1, 0.72);
  pelvis.position.set(0, 0.84, 0);
  pelvis.castShadow = true;
  pelvis.receiveShadow = true;
  bodyPivot.add(pelvis);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.140, 0.140, 0.028, 10), mats.pants);
  belt.scale.set(1.02, 1, 0.72);
  belt.position.set(0, 0.905, 0);
  bodyPivot.add(belt);

  const upperBody = new THREE.Group();
  bodyPivot.add(upperBody);

  // Olive green jersey torso
  const torso = new THREE.Mesh(createTorsoGeometry(), mats.jersey);
  torso.castShadow = true;
  torso.receiveShadow = true;
  upperBody.add(torso);

  // Sleek fitted yellow V-collar trim hugging collarbone seamlessly
  const collarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.072, 1.396, -0.026),
    new THREE.Vector3(-0.076, 1.392, 0.022),
    new THREE.Vector3(-0.044, 1.366, 0.068),
    new THREE.Vector3(0.0, 1.348, 0.082),
    new THREE.Vector3(0.044, 1.366, 0.068),
    new THREE.Vector3(0.076, 1.392, 0.022),
    new THREE.Vector3(0.072, 1.396, -0.026),
    new THREE.Vector3(0.0, 1.404, -0.068)
  ], true);
  const collarGeo = new THREE.TubeGeometry(collarCurve, 28, 0.0085, 6, true);
  const collar = new THREE.Mesh(collarGeo, mats.yellowTrim);
  collar.castShadow = true;
  upperBody.add(collar);

  // Slender faceted neck
  const neckGeo = new THREE.CylinderGeometry(0.044, 0.052, 0.125, 9).toNonIndexed();
  neckGeo.computeVertexNormals();
  const neck = new THREE.Mesh(neckGeo, mats.skin);
  neck.position.set(0, 1.448, 0.004);
  neck.castShadow = true;
  upperBody.add(neck);

  // Delicate thin gold chain necklace resting gently on collarbone skin
  const necklaceCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.056, 1.408, -0.012),
    new THREE.Vector3(-0.054, 1.400, 0.036),
    new THREE.Vector3(-0.028, 1.379, 0.068),
    new THREE.Vector3(0.0, 1.370, 0.075),
    new THREE.Vector3(0.028, 1.379, 0.068),
    new THREE.Vector3(0.054, 1.400, 0.036),
    new THREE.Vector3(0.056, 1.408, -0.012)
  ]);
  const necklace = new THREE.Mesh(
    new THREE.TubeGeometry(necklaceCurve, 22, 0.0024, 5, false),
    mats.gold
  );
  upperBody.add(necklace);

  // Head pivot
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.568, 0.010);
  upperBody.add(headGroup);

  const headMesh = new THREE.Mesh(createHeadGeometry(), mats.face);
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  headGroup.add(headMesh);

  const noseMesh = new THREE.Mesh(createNoseGeometry(), mats.face);
  noseMesh.castShadow = true;
  headGroup.add(noseMesh);

  // Small delicate ears
  for (const side of [-1, 1]) {
    const earGeo = new THREE.BoxGeometry(0.015, 0.042, 0.022).toNonIndexed();
    const ear = new THREE.Mesh(earGeo, mats.skin);
    ear.position.set(side * 0.094, 0.004, -0.008);
    ear.rotation.y = side * -0.18;
    headGroup.add(ear);
  }

  // Hair group attached to head
  const hairGroup = new THREE.Group();
  headGroup.add(hairGroup);

  // Sculpted center-parted hair cap (HIGH hairline above eyebrows!)
  const capMesh = new THREE.Mesh(createHairCapGeometry(), mats.hair);
  capMesh.castShadow = true;
  hairGroup.add(capMesh);

  // Subtle delicate stray wisp along right temple edge (high & clear of eye!)
  const wispGeo = createHairRibbonGeometry(
    [
      new THREE.Vector3(-0.022, 0.118, 0.082),
      new THREE.Vector3(-0.062, 0.082, 0.088),
      new THREE.Vector3(-0.090, 0.036, 0.072),
      new THREE.Vector3(-0.102, -0.014, 0.052)
    ],
    [0.024, 0.018, 0.013, 0.008],
    [
      new THREE.Vector3(0.8, 0.4, -0.3),
      new THREE.Vector3(0.6, 0.4, 0.5),
      new THREE.Vector3(0.4, 0.2, 0.8),
      new THREE.Vector3(0.2, 0.1, 1.0)
    ]
  );
  hairGroup.add(new THREE.Mesh(wispGeo, mats.hair));

  // Tapered graceful face-framing front locks cascading naturally over shoulders onto outer chest
  const sideLocks = [];
  for (const side of [-1, 1]) {
    // Primary silky front curtain lock framing cheek & curving onto outer chest
    sideLocks.push({
      pts: [
        new THREE.Vector3(side * 0.056, 0.106, 0.064),
        new THREE.Vector3(side * 0.096, 0.044, 0.060),
        new THREE.Vector3(side * 0.112, -0.055, 0.044),
        new THREE.Vector3(side * 0.118, -0.185, 0.072),
        new THREE.Vector3(side * 0.120, -0.345, 0.094),
        new THREE.Vector3(side * 0.112, -0.495, 0.090)
      ],
      w: [0.072, 0.084, 0.092, 0.092, 0.074, 0.042],
      sides: [
        new THREE.Vector3(side * 0.55, 0.35, -0.75),
        new THREE.Vector3(side * 0.35, 0.15, -0.92),
        new THREE.Vector3(side * 0.25, 0.05, -0.96),
        new THREE.Vector3(side * 0.72, 0.0, -0.68),
        new THREE.Vector3(side * 0.92, 0.0, -0.38),
        new THREE.Vector3(side * 0.96, 0.0, -0.22)
      ]
    });

    // Secondary fuller outer shoulder layer for natural volume & depth
    sideLocks.push({
      pts: [
        new THREE.Vector3(side * 0.082, 0.082, 0.018),
        new THREE.Vector3(side * 0.118, -0.012, 0.014),
        new THREE.Vector3(side * 0.144, -0.138, 0.024),
        new THREE.Vector3(side * 0.158, -0.295, 0.046),
        new THREE.Vector3(side * 0.154, -0.445, 0.054),
        new THREE.Vector3(side * 0.136, -0.555, 0.042)
      ],
      w: [0.088, 0.098, 0.108, 0.104, 0.084, 0.048],
      sides: [
        new THREE.Vector3(side * 0.18, 0.08, -0.98),
        new THREE.Vector3(side * 0.18, 0.04, -0.98),
        new THREE.Vector3(side * 0.38, 0.0, -0.92),
        new THREE.Vector3(side * 0.68, 0.0, -0.73),
        new THREE.Vector3(side * 0.85, 0.0, -0.52),
        new THREE.Vector3(side * 0.90, 0.0, -0.42)
      ]
    });
  }

  for (const lock of sideLocks) {
    const mesh = new THREE.Mesh(
      createHairRibbonGeometry(lock.pts, lock.w, lock.sides),
      mats.hair
    );
    mesh.castShadow = true;
    hairGroup.add(mesh);
  }

  // Full layered back hair draping naturally past shoulder blades
  for (let i = 0; i < 7; i++) {
    const t = (i / 6) * 2 - 1;
    const xBase = t * 0.102;
    const zBack = -0.096 + Math.abs(t) * 0.040;
    const lenOffset = Math.abs(t) * 0.045;
    const mesh = new THREE.Mesh(
      createHairRibbonGeometry(
        [
          new THREE.Vector3(xBase * 0.85, 0.070, zBack + 0.012),
          new THREE.Vector3(xBase * 1.12, -0.045, zBack - 0.012),
          new THREE.Vector3(xBase * 1.32, -0.200, zBack - 0.032),
          new THREE.Vector3(xBase * 1.40, -0.375 + lenOffset, zBack - 0.034),
          new THREE.Vector3(xBase * 1.28, -0.530 + lenOffset, zBack - 0.020)
        ],
        [0.088, 0.108, 0.118, 0.102, 0.064],
        [
          new THREE.Vector3(1, 0, t * 0.28),
          new THREE.Vector3(1, 0, t * 0.30),
          new THREE.Vector3(1, 0, t * 0.24),
          new THREE.Vector3(1, 0, t * 0.18),
          new THREE.Vector3(1, 0, t * 0.12)
        ]
      ),
      mats.hair
    );
    mesh.castShadow = true;
    hairGroup.add(mesh);
  }

  // Build seamless arms with rounded joints & realistic tapered female silhouette
  function buildArm(side) {
    const isRightArm = side === -1; // -X = character's right arm (viewer's left)
    const upperLen = 0.255;
    const foreLen = 0.245;

    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.168, 1.340, 0);

    // Rounded shoulder cap smoothly blending torso to sleeve
    const shoulderCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.056, 8, 6).toNonIndexed(),
      mats.oliveFlat
    );
    shoulderCap.scale.set(1.0, 0.96, 0.94);
    shoulderCap.castShadow = true;
    shoulder.add(shoulderCap);

    // Short olive jersey sleeve
    const sleeveGeo = new THREE.CylinderGeometry(0.055, 0.064, 0.165, 8).toNonIndexed();
    sleeveGeo.computeVertexNormals();
    const sleeve = new THREE.Mesh(sleeveGeo, mats.oliveFlat);
    sleeve.position.set(0, -0.082, 0);
    sleeve.castShadow = true;
    shoulder.add(sleeve);

    // Slim fitted yellow sleeve cuff trim
    const cuffGeo = new THREE.CylinderGeometry(0.063, 0.065, 0.022, 8).toNonIndexed();
    cuffGeo.computeVertexNormals();
    const cuff = new THREE.Mesh(cuffGeo, mats.yellowTrim);
    cuff.position.set(0, -0.158, 0);
    cuff.castShadow = true;
    shoulder.add(cuff);

    // Upper arm skin continuing cleanly to elbow
    const upperArmGeo = new THREE.CylinderGeometry(0.044, 0.036, upperLen - 0.10, 8).toNonIndexed();
    upperArmGeo.computeVertexNormals();
    const upperArm = new THREE.Mesh(upperArmGeo, mats.skin);
    upperArm.position.set(0, -0.185, 0);
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    // Rounded elbow joint sphere eliminates any jagged gap when bent
    const elbow = new THREE.Group();
    elbow.position.set(0, -upperLen, 0);
    shoulder.add(elbow);

    const elbowJoint = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 8, 6).toNonIndexed(),
      isRightArm ? mats.tattooArm : mats.skin
    );
    elbowJoint.castShadow = true;
    elbow.add(elbowJoint);

    // Tapered forearm (tattooed on right arm)
    const forearmGeo = new THREE.CylinderGeometry(0.036, 0.026, foreLen, 8).toNonIndexed();
    forearmGeo.computeVertexNormals();
    const forearm = new THREE.Mesh(forearmGeo, isRightArm ? mats.tattooArm : mats.skin);
    forearm.position.set(0, -foreLen * 0.5, 0);
    forearm.castShadow = true;
    elbow.add(forearm);

    // Snug dusty-pink/beige braided bracelet (twisted torus strands, NO spikes!)
    if (isRightArm) {
      const braceletGroup = new THREE.Group();
      braceletGroup.position.set(0, -foreLen + 0.034, 0);
      for (const tilt of [0.14, -0.14]) {
        const ringGeo = new THREE.TorusGeometry(0.029, 0.0055, 6, 14).toNonIndexed();
        ringGeo.computeVertexNormals();
        const ring = new THREE.Mesh(ringGeo, mats.bracelet);
        ring.rotation.x = Math.PI / 2 + tilt;
        braceletGroup.add(ring);
      }
      elbow.add(braceletGroup);
    }

    const hand = createSculptedHand(mats, side);
    hand.position.set(0, -foreLen + 0.008, 0);
    elbow.add(hand);

    return { shoulder, elbow, hand, upperLen, foreLen };
  }

  const rightArm = buildArm(-1); // Character's right (-X)
  const leftArm = buildArm(1);   // Character's left (+X)
  upperBody.add(rightArm.shoulder);
  upperBody.add(leftArm.shoulder);

  // Legs (dark charcoal relaxed trousers + sneakers)
  function buildLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.086, 0.785, 0);

    const thighGeo = new THREE.CylinderGeometry(0.076, 0.062, 0.39, 8).toNonIndexed();
    thighGeo.computeVertexNormals();
    const thigh = new THREE.Mesh(thighGeo, mats.pants);
    thigh.position.set(0, -0.195, 0);
    thigh.castShadow = true;
    thigh.receiveShadow = true;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.set(0, -0.385, 0);
    hip.add(knee);

    const shinGeo = new THREE.CylinderGeometry(0.060, 0.050, 0.355, 8).toNonIndexed();
    shinGeo.computeVertexNormals();
    const shin = new THREE.Mesh(shinGeo, mats.pants);
    shin.position.set(0, -0.165, 0);
    shin.castShadow = true;
    shin.receiveShadow = true;
    knee.add(shin);

    const shoe = createSneaker(mats);
    shoe.position.set(0, -0.40, 0);
    knee.add(shoe);

    return { hip, knee };
  }

  const rightLeg = buildLeg(-1);
  const leftLeg = buildLeg(1);
  bodyPivot.add(rightLeg.hip);
  bodyPivot.add(leftLeg.hip);

  // Exact vector-aimed reference pose: right hand resting softly beside her hair & ear!
  function applyReferenceArmPose() {
    const shoulderWorld = rightArm.shoulder.position.clone();
    const elbowTarget = new THREE.Vector3(-0.375, 1.245, 0.055);
    const wristTarget = new THREE.Vector3(-0.188, 1.448, 0.030);

    const upperDir = new THREE.Vector3().subVectors(elbowTarget, shoulderWorld);
    aimLocalMinusY(rightArm.shoulder, upperDir);

    // Compute forearm direction inside shoulder's local space
    const foreWorldDir = new THREE.Vector3().subVectors(wristTarget, elbowTarget).normalize();
    const invShoulderQ = rightArm.shoulder.quaternion.clone().invert();
    const foreLocalDir = foreWorldDir.applyQuaternion(invShoulderQ);
    aimLocalMinusY(rightArm.elbow, foreLocalDir);

    // Angle hand gently inward toward her right temple/hair
    rightArm.hand.rotation.set(-0.2, 0.15, -0.38);
  }

  function applyBasePose() {
    if (pose === 'reference') {
      applyReferenceArmPose();

      leftArm.shoulder.rotation.set(0.05, 0.0, 0.16);
      leftArm.elbow.rotation.set(-0.16, 0.0, 0.06);

      headGroup.rotation.set(-0.04, 0.08, -0.05);
      rightLeg.hip.rotation.set(-0.03, -0.07, -0.02);
      leftLeg.hip.rotation.set(0.03, 0.07, 0.02);
    } else {
      rightArm.shoulder.rotation.set(0.04, 0, -0.15);
      rightArm.elbow.rotation.set(-0.14, 0, -0.04);
      leftArm.shoulder.rotation.set(0.04, 0, 0.15);
      leftArm.elbow.rotation.set(-0.14, 0, 0.04);
    }
  }

  applyBasePose();

  const baseRightShoulderQ = rightArm.shoulder.quaternion.clone();
  let walkPhase = 0;

  function update(dt, anim = {}) {
    const {
      time = 0,
      isMoving = false,
      moveSpeed = 0,
      isGrounded = true,
      headPitch = 0
    } = anim;

    const breath = Math.sin(time * 1.9);
    upperBody.position.y = breath * 0.0045;

    if (pose === 'reference') {
      headGroup.rotation.x = -0.04 + Math.sin(time * 1.05) * 0.018;
      headGroup.rotation.y = 0.08 + Math.sin(time * 0.62) * 0.042;
      headGroup.rotation.z = -0.05 + Math.cos(time * 0.78) * 0.014;
      rightArm.shoulder.quaternion.copy(baseRightShoulderQ);
      leftArm.shoulder.rotation.z = 0.16 - breath * 0.010;
      return;
    }

    if (isMoving && isGrounded) {
      walkPhase += dt * (moveSpeed * 2.35);
    } else {
      walkPhase *= Math.max(0, 1 - dt * 8);
    }

    const stride = isMoving && isGrounded ? Math.min(1, moveSpeed / 4.2) : 0;
    const swing = Math.sin(walkPhase) * 0.42 * stride;

    if (!isGrounded) {
      rightLeg.hip.rotation.x = -0.28;
      rightLeg.knee.rotation.x = 0.45;
      leftLeg.hip.rotation.x = 0.14;
      leftLeg.knee.rotation.x = 0.25;
      rightArm.shoulder.rotation.x = -0.35;
      leftArm.shoulder.rotation.x = -0.22;
    } else {
      rightLeg.hip.rotation.x = swing;
      leftLeg.hip.rotation.x = -swing;
      rightLeg.knee.rotation.x = Math.max(0, -Math.sin(walkPhase + 0.5)) * 0.45 * stride;
      leftLeg.knee.rotation.x = Math.max(0, Math.sin(walkPhase + 0.5)) * 0.45 * stride;

      rightArm.shoulder.rotation.x = 0.04 - swing * 0.62;
      leftArm.shoulder.rotation.x = 0.04 + swing * 0.62;
      rightArm.shoulder.rotation.z = -0.15 - breath * 0.008;
      leftArm.shoulder.rotation.z = 0.15 + breath * 0.008;
    }

    bodyPivot.position.y = isMoving && isGrounded ? Math.abs(Math.sin(walkPhase)) * 0.024 * stride : 0;
    headGroup.rotation.x = -headPitch;
  }

  root.userData = {
    isPlayer,
    headGroup,
    hairGroup,
    update
  };

  return root;
}
