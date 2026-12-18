import * as THREE from 'three';

function createFaceTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Base warm-cool fair skin tone
  ctx.fillStyle = '#d8b4a5';
  ctx.fillRect(0, 0, size, size);

  // Subtle planar shading around temples, jaw and cheeks
  const edgeGrad = ctx.createRadialGradient(
    size * 0.5, size * 0.44, size * 0.14,
    size * 0.5, size * 0.5, size * 0.56
  );
  edgeGrad.addColorStop(0, 'rgba(244, 214, 200, 0.35)');
  edgeGrad.addColorStop(0.65, 'rgba(205, 165, 152, 0.12)');
  edgeGrad.addColorStop(1, 'rgba(155, 120, 112, 0.48)');
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, size, size);

  // Subtle cheek blush
  for (const sx of [0.29, 0.71]) {
    const blush = ctx.createRadialGradient(
      size * sx, size * 0.56, 8,
      size * sx, size * 0.56, size * 0.16
    );
    blush.addColorStop(0, 'rgba(204, 130, 122, 0.28)');
    blush.addColorStop(1, 'rgba(204, 130, 122, 0)');
    ctx.fillStyle = blush;
    ctx.fillRect(0, 0, size, size);
  }

  // Soft nose bridge contour & tip highlight
  ctx.fillStyle = 'rgba(155, 112, 102, 0.18)';
  ctx.beginPath();
  ctx.moveTo(size * 0.445, size * 0.42);
  ctx.lineTo(size * 0.43, size * 0.59);
  ctx.lineTo(size * 0.47, size * 0.615);
  ctx.lineTo(size * 0.48, size * 0.42);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(size * 0.555, size * 0.42);
  ctx.lineTo(size * 0.57, size * 0.59);
  ctx.lineTo(size * 0.53, size * 0.615);
  ctx.lineTo(size * 0.52, size * 0.42);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(246, 224, 214, 0.34)';
  ctx.beginPath();
  ctx.moveTo(size * 0.485, size * 0.43);
  ctx.lineTo(size * 0.515, size * 0.43);
  ctx.lineTo(size * 0.522, size * 0.585);
  ctx.lineTo(size * 0.478, size * 0.585);
  ctx.closePath();
  ctx.fill();

  // Subtle under-nose shadow
  ctx.fillStyle = 'rgba(128, 90, 84, 0.32)';
  ctx.beginPath();
  ctx.ellipse(size * 0.5, size * 0.625, size * 0.055, size * 0.016, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrows (thin, softly arched, chestnut-ash brown)
  function drawBrow(side) {
    ctx.save();
    ctx.translate(size * 0.5, 0);
    ctx.scale(side, 1);

    ctx.fillStyle = '#6f5143';
    ctx.beginPath();
    ctx.moveTo(size * 0.068, size * 0.358);
    ctx.quadraticCurveTo(size * 0.16, size * 0.312, size * 0.258, size * 0.342);
    ctx.quadraticCurveTo(size * 0.275, size * 0.352, size * 0.286, size * 0.365);
    ctx.quadraticCurveTo(size * 0.20, size * 0.336, size * 0.155, size * 0.34);
    ctx.quadraticCurveTo(size * 0.10, size * 0.346, size * 0.066, size * 0.372);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  drawBrow(1);
  drawBrow(-1);

  // Almond-shaped narrowed eyes with dark subtle winged liner
  function drawEye(side) {
    ctx.save();
    ctx.translate(size * 0.5, 0);
    ctx.scale(side, 1);

    const eyeY = size * 0.438;

    // Soft eyelid crease shading
    const lidGrad = ctx.createRadialGradient(size * 0.165, eyeY - 12, 4, size * 0.165, eyeY - 6, 48);
    lidGrad.addColorStop(0, 'rgba(146, 108, 102, 0.35)');
    lidGrad.addColorStop(1, 'rgba(146, 108, 102, 0)');
    ctx.fillStyle = lidGrad;
    ctx.fillRect(size * 0.04, eyeY - 46, size * 0.28, 70);

    // Sclera
    ctx.fillStyle = '#e5dcd7';
    ctx.beginPath();
    ctx.moveTo(size * 0.075, eyeY + 8);
    ctx.quadraticCurveTo(size * 0.155, eyeY - 17, size * 0.256, eyeY - 4);
    ctx.quadraticCurveTo(size * 0.165, eyeY + 22, size * 0.075, eyeY + 8);
    ctx.closePath();
    ctx.fill();

    // Clip iris inside eye
    ctx.save();
    ctx.clip();

    // Soft dark-grey-brown iris
    const irisX = size * 0.158;
    const irisY = eyeY + 2;
    const irisGrad = ctx.createRadialGradient(irisX, irisY, 2, irisX, irisY, 23);
    irisGrad.addColorStop(0, '#1e1918');
    irisGrad.addColorStop(0.55, '#413a39');
    irisGrad.addColorStop(0.9, '#2a2424');
    irisGrad.addColorStop(1, '#1d1716');
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.ellipse(irisX, irisY, 22, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle specular glint
    ctx.fillStyle = 'rgba(255, 248, 244, 0.65)';
    ctx.beginPath();
    ctx.arc(irisX - 6, irisY - 4, 3.6, 0, Math.PI * 2);
    ctx.fill();

    // Upper eyelid shadow across top of iris
    ctx.fillStyle = 'rgba(28, 20, 18, 0.45)';
    ctx.fillRect(size * 0.06, eyeY - 22, size * 0.22, 18);

    ctx.restore();

    // Dark almond upper eyeliner + subtle wing
    ctx.fillStyle = '#1b1413';
    ctx.beginPath();
    ctx.moveTo(size * 0.070, eyeY + 9);
    ctx.quadraticCurveTo(size * 0.155, eyeY - 22, size * 0.264, eyeY - 7);
    ctx.lineTo(size * 0.285, eyeY - 12);
    ctx.quadraticCurveTo(size * 0.268, eyeY - 1, size * 0.252, eyeY + 1);
    ctx.quadraticCurveTo(size * 0.155, eyeY - 11, size * 0.076, eyeY + 9);
    ctx.closePath();
    ctx.fill();

    // Subtle soft lower lash shadow
    ctx.strokeStyle = 'rgba(72, 52, 48, 0.42)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(size * 0.095, eyeY + 12);
    ctx.quadraticCurveTo(size * 0.175, eyeY + 19, size * 0.246, eyeY + 2);
    ctx.stroke();

    ctx.restore();
  }

  drawEye(1);
  drawEye(-1);

  // Lips (muted coral-rose / terracotta pink)
  const mouthY = size * 0.742;

  // Under-lip soft shadow
  ctx.fillStyle = 'rgba(130, 88, 86, 0.34)';
  ctx.beginPath();
  ctx.ellipse(size * 0.5, mouthY + 34, size * 0.088, size * 0.02, 0, 0, Math.PI * 2);
  ctx.fill();

  // Lower lip
  const lowerLipGrad = ctx.createLinearGradient(0, mouthY + 2, 0, mouthY + 30);
  lowerLipGrad.addColorStop(0, '#a35d54');
  lowerLipGrad.addColorStop(0.45, '#be7468');
  lowerLipGrad.addColorStop(1, '#9d5850');
  ctx.fillStyle = lowerLipGrad;
  ctx.beginPath();
  ctx.moveTo(size * 0.388, mouthY + 4);
  ctx.quadraticCurveTo(size * 0.445, mouthY + 29, size * 0.5, mouthY + 29);
  ctx.quadraticCurveTo(size * 0.555, mouthY + 29, size * 0.612, mouthY + 4);
  ctx.quadraticCurveTo(size * 0.5, mouthY + 8, size * 0.388, mouthY + 4);
  ctx.closePath();
  ctx.fill();

  // Upper lip with cupid's bow
  const upperLipGrad = ctx.createLinearGradient(0, mouthY - 22, 0, mouthY + 6);
  upperLipGrad.addColorStop(0, '#96524b');
  upperLipGrad.addColorStop(1, '#ad6258');
  ctx.fillStyle = upperLipGrad;
  ctx.beginPath();
  ctx.moveTo(size * 0.384, mouthY + 3);
  ctx.quadraticCurveTo(size * 0.445, mouthY - 14, size * 0.478, mouthY - 15);
  ctx.quadraticCurveTo(size * 0.5, mouthY - 9, size * 0.522, mouthY - 15);
  ctx.quadraticCurveTo(size * 0.555, mouthY - 14, size * 0.616, mouthY + 3);
  ctx.quadraticCurveTo(size * 0.5, mouthY + 8, size * 0.384, mouthY + 3);
  ctx.closePath();
  ctx.fill();

  // Lip parting line
  ctx.strokeStyle = 'rgba(72, 34, 30, 0.72)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(size * 0.388, mouthY + 3);
  ctx.quadraticCurveTo(size * 0.455, mouthY + 5, size * 0.5, mouthY + 4);
  ctx.quadraticCurveTo(size * 0.545, mouthY + 5, size * 0.612, mouthY + 3);
  ctx.stroke();

  // Subtle lower lip highlight
  ctx.fillStyle = 'rgba(244, 200, 190, 0.35)';
  ctx.beginPath();
  ctx.ellipse(size * 0.5, mouthY + 17, size * 0.048, size * 0.008, 0, 0, Math.PI * 2);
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

  // Vertical gradient from darker roots to warm chestnut brown lengths
  const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
  baseGrad.addColorStop(0, '#2a1811');
  baseGrad.addColorStop(0.18, '#4a2e1e');
  baseGrad.addColorStop(0.55, '#5d3a25');
  baseGrad.addColorStop(0.85, '#462a1b');
  baseGrad.addColorStop(1, '#311d13');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // Fine directional hair strand streaks
  for (let i = 0; i < 190; i++) {
    const x = (i / 190) * w + Math.sin(i * 12.7) * 2.5;
    const isLight = i % 3 === 0;
    ctx.strokeStyle = isLight
      ? `rgba(128, 84, 52, ${0.14 + (i % 5) * 0.03})`
      : `rgba(30, 16, 10, ${0.16 + (i % 4) * 0.04})`;
    ctx.lineWidth = 1.2 + (i % 3) * 0.7;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(
      x + Math.sin(i * 0.7) * 6, h * 0.35,
      x - Math.sin(i * 0.9) * 7, h * 0.68,
      x + Math.cos(i * 1.1) * 5, h
    );
    ctx.stroke();
  }

  // Subtle sheen band across mid-crown
  const sheen = ctx.createLinearGradient(0, h * 0.12, 0, h * 0.34);
  sheen.addColorStop(0, 'rgba(180, 130, 92, 0)');
  sheen.addColorStop(0.5, 'rgba(180, 130, 92, 0.16)');
  sheen.addColorStop(1, 'rgba(180, 130, 92, 0)');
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
  ctx.fillStyle = '#3b4623';
  ctx.fillRect(0, 0, w, h);

  // Subtle woven geometric low-poly tint variation
  for (let i = 0; i < 18; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(84, 98, 46, 0.12)' : 'rgba(28, 34, 16, 0.12)';
    const x0 = ((i * 73) % w);
    const y0 = ((i * 41) % h);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0 + 110, y0 + 25);
    ctx.lineTo(x0 + 45, y0 + 130);
    ctx.closePath();
    ctx.fill();
  }

  // Front graphic region is centered at u = 0.5 (x = w * 0.5)
  const cx = w * 0.5;

  // Yellow sports collar V-band printed flush at top front
  ctx.strokeStyle = '#d9aa2d';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.moveTo(cx - 88, 0);
  ctx.lineTo(cx, 78);
  ctx.lineTo(cx + 88, 0);
  ctx.stroke();

  // Subtle chest golden-yellow jersey graphic bar & retro athletic text
  ctx.fillStyle = '#d9aa2d';
  ctx.fillRect(cx - 104, 212, 208, 12);
  ctx.fillRect(cx - 104, 304, 208, 8);

  ctx.save();
  ctx.fillStyle = '#d9aa2d';
  ctx.font = 'bold 58px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BRASIL', cx, 265);
  ctx.restore();

  // Distress/stitch cutout lines over letters for authentic jersey look
  ctx.fillStyle = '#3b4623';
  ctx.fillRect(cx - 110, 261, 220, 4);

  // Subtle athletic back number on rear (u = 0 / 1)
  ctx.fillStyle = 'rgba(217, 170, 45, 0.9)';
  ctx.font = 'bold 88px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('10', 0, 235);
  ctx.fillText('10', w, 235);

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

  // Matching skin base
  ctx.fillStyle = '#d7b2a2';
  ctx.fillRect(0, 0, w, h);

  // Subtle skin shading
  const skinGrad = ctx.createLinearGradient(0, 0, 0, h);
  skinGrad.addColorStop(0, 'rgba(240, 210, 198, 0.25)');
  skinGrad.addColorStop(1, 'rgba(170, 130, 120, 0.28)');
  ctx.fillStyle = skinGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle black/grey botanical & organic linework sleeve tattoo
  ctx.save();
  ctx.strokeStyle = 'rgba(42, 36, 40, 0.42)';
  ctx.fillStyle = 'rgba(56, 48, 52, 0.16)';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Soft shaded ink wash patches
  for (let i = 0; i < 6; i++) {
    const px = 40 + (i * 39) % 180;
    const py = 45 + (i * 47) % 175;
    const g = ctx.createRadialGradient(px, py, 3, px, py, 34);
    g.addColorStop(0, 'rgba(52, 46, 52, 0.22)');
    g.addColorStop(1, 'rgba(52, 46, 52, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // Flowing vine branches
  ctx.lineWidth = 2.6;
  for (const offset of [0, 82, 162]) {
    ctx.beginPath();
    ctx.moveTo(offset + 20, 18);
    ctx.bezierCurveTo(offset + 52, 72, offset - 12, 128, offset + 38, 192);
    ctx.bezierCurveTo(offset + 62, 218, offset + 18, 236, offset + 28, 248);
    ctx.stroke();
  }

  // Stylized fine-line petals / leaves
  const leaves = [
    [62, 78, 0.5, 22], [116, 108, -0.6, 20], [164, 72, 0.35, 24],
    [82, 152, -0.45, 22], [188, 146, 0.65, 21], [134, 196, -0.25, 19],
    [48, 192, 0.55, 18], [218, 98, -0.5, 17]
  ];
  ctx.lineWidth = 2.0;
  for (const [lx, ly, rot, len] of leaves) {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.fillStyle = 'rgba(48, 42, 46, 0.14)';
    ctx.beginPath();
    ctx.moveTo(0, -len);
    ctx.quadraticCurveTo(len * 0.55, 0, 0, len);
    ctx.quadraticCurveTo(-len * 0.55, 0, 0, -len);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -len * 0.75);
    ctx.lineTo(0, len * 0.75);
    ctx.stroke();
    ctx.restore();
  }

  // Fine gothic-ish tiny wrist script/motif
  ctx.strokeStyle = 'rgba(40, 34, 38, 0.48)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(128, 212, 11, 0.2, Math.PI * 1.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(128, 200);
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
    return [p[0], ring.y, p[1]];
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

      // Avoid seam wrap jump on cylindrical torso UVs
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
  const segments = 12;
  const specs = [
    { y: -0.125, rx: 0.028, rz: 0.036, chin: 0.015 },
    { y: -0.098, rx: 0.062, rz: 0.072, chin: 0.018 },
    { y: -0.056, rx: 0.084, rz: 0.088, lip: 0.012 },
    { y: -0.014, rx: 0.093, rz: 0.094, cheek: 0.008, noseBase: 0.01 },
    { y: 0.026, rx: 0.095, rz: 0.095, eyeIndent: 0.006 },
    { y: 0.068, rx: 0.092, rz: 0.094, brow: 0.006 },
    { y: 0.112, rx: 0.080, rz: 0.088 },
    { y: 0.138, rx: 0.048, rz: 0.055 },
    { y: 0.148, rx: 0.010, rz: 0.012 }
  ];

  const rings = specs.map((s) =>
    createOvalRing(s.y, s.rx, s.rz, segments, (theta, x, z) => {
      const front = Math.max(0, Math.cos(theta));
      const side = Math.abs(Math.sin(theta));
      if (front > 0.25) {
        if (s.chin) z += s.chin * Math.pow(front, 2.2);
        if (s.lip) z += s.lip * Math.pow(front, 4.0);
        if (s.noseBase) z += s.noseBase * Math.pow(front, 3.0);
        if (s.brow) z += s.brow * Math.pow(front, 2.0);
        if (s.eyeIndent) z -= s.eyeIndent * Math.pow(Math.sin(Math.min(1, side * 1.45)), 1.5) * front;
        if (s.cheek) {
          x += Math.sign(x) * s.cheek * side * front;
          z += s.cheek * 0.45 * side * front;
        }
      }
      // Subtle flattened back of skull
      if (Math.cos(theta) < -0.2) {
        z *= 0.94;
      }
      return [x, z];
    })
  );

  // Planar front UV mapping specifically matching createFaceTexture()
  const geo = buildLoftGeometry(rings, {
    segments,
    closed: true,
    planarFrontUV: true,
    uvBounds: { minX: -0.098, maxX: 0.098, minY: -0.128, maxY: 0.138 }
  });

  return geo;
}

function createNoseGeometry() {
  const geo = new THREE.BufferGeometry();
  const top = [0, 0.025, 0.098];
  const tip = [0, -0.024, 0.120];
  const bottom = [0, -0.032, 0.097];
  const left = [-0.017, -0.026, 0.098];
  const right = [0.017, -0.026, 0.098];
  const topL = [-0.010, 0.020, 0.092];
  const topR = [0.010, 0.020, 0.092];

  const verts = [
    ...top, ...left, ...tip,
    ...top, ...tip, ...right,
    ...left, ...bottom, ...tip,
    ...tip, ...bottom, ...right,
    ...top, ...topL, ...left,
    ...top, ...right, ...topR
  ];

  // Sample skin-nose region from face texture
  const uvs = [];
  for (let i = 0; i < verts.length / 3; i++) {
    const x = verts[i * 3];
    const y = verts[i * 3 + 1];
    uvs.push(
      THREE.MathUtils.clamp(0.5 + x * 3.8, 0.42, 0.58),
      THREE.MathUtils.clamp(0.5 + y * 3.4, 0.36, 0.56)
    );
  }

  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

function createHairRibbonGeometry(spinePoints, widths, twistAngles = null) {
  const positions = [];
  const uvs = [];
  const count = spinePoints.length;

  const sideVec = new THREE.Vector3();
  const fwdVec = new THREE.Vector3();
  const upVec = new THREE.Vector3(0, 1, 0);

  const leftPts = [];
  const rightPts = [];

  for (let i = 0; i < count; i++) {
    const p = spinePoints[i];
    const prev = spinePoints[Math.max(0, i - 1)];
    const next = spinePoints[Math.min(count - 1, i + 1)];
    fwdVec.subVectors(next, prev).normalize();

    if (Math.abs(fwdVec.dot(upVec)) > 0.94) {
      sideVec.set(1, 0, 0);
    } else {
      sideVec.crossVectors(fwdVec, new THREE.Vector3(0, 0, 1)).normalize();
      if (sideVec.lengthSq() < 0.01) sideVec.set(1, 0, 0);
    }

    const angle = twistAngles ? twistAngles[i] : 0;
    if (angle !== 0) {
      sideVec.applyAxisAngle(fwdVec, angle);
    }

    const halfW = widths[i] * 0.5;
    leftPts.push(p.clone().addScaledVector(sideVec, -halfW));
    rightPts.push(p.clone().addScaledVector(sideVec, halfW));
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
    { y: 0.90, rx: 0.145, rz: 0.098 },
    { y: 0.98, rx: 0.132, rz: 0.090 },
    { y: 1.07, rx: 0.122, rz: 0.086 },
    { y: 1.18, rx: 0.142, rz: 0.104, bust: 0.018 },
    { y: 1.29, rx: 0.158, rz: 0.096, bust: 0.008 },
    { y: 1.375, rx: 0.168, rz: 0.086 },
    { y: 1.415, rx: 0.112, rz: 0.072 }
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

function createSneaker(mats) {
  const shoe = new THREE.Group();

  const sole = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.028, 0.225), mats.sole);
  sole.position.set(0, 0.014, 0.032);
  sole.castShadow = true;
  sole.receiveShadow = true;
  shoe.add(sole);

  const upperGeo = new THREE.BoxGeometry(0.084, 0.056, 0.185);
  const upper = new THREE.Mesh(upperGeo, mats.shoeUpper);
  upper.position.set(0, 0.052, 0.016);
  upper.castShadow = true;
  shoe.add(upper);

  const toeGeo = new THREE.BoxGeometry(0.080, 0.038, 0.068);
  const toe = new THREE.Mesh(toeGeo, mats.shoeUpper);
  toe.position.set(0, 0.044, 0.110);
  toe.castShadow = true;
  shoe.add(toe);

  // Subtle olive & yellow jersey-matching sneaker accent
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.089, 0.018, 0.11), mats.oliveFlat);
  stripe.position.set(0, 0.046, 0.022);
  shoe.add(stripe);

  const heelTab = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.022, 0.018), mats.yellowTrim);
  heelTab.position.set(0, 0.072, -0.072);
  shoe.add(heelTab);

  return shoe;
}

export function createCharacter(options = {}) {
  const { isPlayer = false, pose = isPlayer ? 'idle' : 'reference' } = options;

  const root = new THREE.Group();
  root.name = isPlayer ? 'PlayerCharacter' : 'CloneCharacter';

  const faceTex = createFaceTexture();
  const hairTex = createHairTexture();
  const jerseyTex = createJerseyTexture();
  const tattooTex = createTattooArmTexture();

  const mats = {
    skin: new THREE.MeshStandardMaterial({
      color: 0xd9b5a6,
      roughness: 0.78,
      metalness: 0.02,
      flatShading: true
    }),
    face: new THREE.MeshStandardMaterial({
      map: faceTex,
      roughness: 0.76,
      metalness: 0.02,
      flatShading: true
    }),
    hair: new THREE.MeshStandardMaterial({
      map: hairTex,
      roughness: 0.72,
      metalness: 0.06,
      flatShading: true,
      side: THREE.DoubleSide
    }),
    jersey: new THREE.MeshStandardMaterial({
      map: jerseyTex,
      roughness: 0.86,
      metalness: 0.02,
      flatShading: true
    }),
    oliveFlat: new THREE.MeshStandardMaterial({
      color: 0x3b4623,
      roughness: 0.86,
      metalness: 0.02,
      flatShading: true
    }),
    yellowTrim: new THREE.MeshStandardMaterial({
      color: 0xd9aa2d,
      roughness: 0.72,
      metalness: 0.05,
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
      color: 0xdcc27c,
      roughness: 0.28,
      metalness: 0.88,
      flatShading: true
    }),
    bracelet: new THREE.MeshStandardMaterial({
      color: 0xc2a397,
      roughness: 0.8,
      metalness: 0.04,
      flatShading: true
    }),
    tattooArm: new THREE.MeshStandardMaterial({
      map: tattooTex,
      roughness: 0.78,
      metalness: 0.02,
      flatShading: true
    })
  };

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // Pelvis / dark trousers hip block
  const pelvisGeo = new THREE.CylinderGeometry(0.145, 0.142, 0.17, 10).toNonIndexed();
  pelvisGeo.computeVertexNormals();
  const pelvis = new THREE.Mesh(pelvisGeo, mats.pants);
  pelvis.scale.set(1.02, 1, 0.72);
  pelvis.position.set(0, 0.84, 0);
  pelvis.castShadow = true;
  pelvis.receiveShadow = true;
  bodyPivot.add(pelvis);

  // Waistband seam
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.147, 0.147, 0.03, 10), mats.pants);
  belt.scale.set(1.02, 1, 0.72);
  belt.position.set(0, 0.905, 0);
  bodyPivot.add(belt);

  // Upper body breathing group
  const upperBody = new THREE.Group();
  bodyPivot.add(upperBody);

  // Torso (olive jersey with yellow chest graphic)
  const torso = new THREE.Mesh(createTorsoGeometry(), mats.jersey);
  torso.castShadow = true;
  torso.receiveShadow = true;
  upperBody.add(torso);

  // Raised 3D yellow V/crew collar rim around neck opening
  const collarGeo = new THREE.TorusGeometry(0.088, 0.015, 6, 12).toNonIndexed();
  collarGeo.computeVertexNormals();
  const collar = new THREE.Mesh(collarGeo, mats.yellowTrim);
  collar.rotation.x = Math.PI / 2 + 0.18;
  collar.scale.set(1.06, 0.92, 1);
  collar.position.set(0, 1.396, 0.012);
  collar.castShadow = true;
  upperBody.add(collar);

  // Neck
  const neckGeo = new THREE.CylinderGeometry(0.047, 0.056, 0.125, 8).toNonIndexed();
  neckGeo.computeVertexNormals();
  const neck = new THREE.Mesh(neckGeo, mats.skin);
  neck.position.set(0, 1.448, 0.004);
  neck.castShadow = true;
  upperBody.add(neck);

  // Thin gold chain necklace around collarbone
  const necklaceCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.068, 1.412, -0.022),
    new THREE.Vector3(-0.066, 1.404, 0.034),
    new THREE.Vector3(-0.034, 1.376, 0.072),
    new THREE.Vector3(0.0, 1.366, 0.082),
    new THREE.Vector3(0.034, 1.376, 0.072),
    new THREE.Vector3(0.066, 1.404, 0.034),
    new THREE.Vector3(0.068, 1.412, -0.022)
  ]);
  const necklaceGeo = new THREE.TubeGeometry(necklaceCurve, 22, 0.0032, 5, false);
  const necklace = new THREE.Mesh(necklaceGeo, mats.gold);
  upperBody.add(necklace);

  // Tiny gold pendant charm at center of chain
  const pendant = new THREE.Mesh(new THREE.OctahedronGeometry(0.006, 0), mats.gold);
  pendant.position.set(0, 1.364, 0.083);
  upperBody.add(pendant);

  // Head pivot
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.568, 0.012);
  upperBody.add(headGroup);

  const headMesh = new THREE.Mesh(createHeadGeometry(), mats.face);
  headMesh.castShadow = true;
  headMesh.receiveShadow = true;
  headGroup.add(headMesh);

  const noseMesh = new THREE.Mesh(createNoseGeometry(), mats.face);
  noseMesh.castShadow = true;
  headGroup.add(noseMesh);

  // Ears
  for (const side of [-1, 1]) {
    const earGeo = new THREE.BoxGeometry(0.018, 0.044, 0.024).toNonIndexed();
    const ear = new THREE.Mesh(earGeo, mats.skin);
    ear.position.set(side * 0.095, 0.004, -0.008);
    ear.rotation.y = side * -0.18;
    headGroup.add(ear);
  }

  // Hair group attached to head so it tilts naturally
  const hairGroup = new THREE.Group();
  headGroup.add(hairGroup);

  // Scalp crown cap (center-parted faceted dome)
  const capGeo = new THREE.SphereGeometry(0.104, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62).toNonIndexed();
  capGeo.computeVertexNormals();
  const cap = new THREE.Mesh(capGeo, mats.hair);
  cap.scale.set(1.02, 1.07, 1.05);
  cap.position.set(0, 0.044, -0.012);
  cap.castShadow = true;
  hairGroup.add(cap);

  // Center-parted front crown hair curtains framing forehead
  for (const side of [-1, 1]) {
    const crownCurtain = createHairRibbonGeometry(
      [
        new THREE.Vector3(side * 0.006, 0.146, 0.025),
        new THREE.Vector3(side * 0.056, 0.128, 0.068),
        new THREE.Vector3(side * 0.098, 0.062, 0.060),
        new THREE.Vector3(side * 0.112, -0.028, 0.052)
      ],
      [0.06, 0.095, 0.085, 0.075],
      [side * 0.1, side * 0.35, side * 0.65, side * 0.7]
    );
    const curtainMesh = new THREE.Mesh(crownCurtain, mats.hair);
    curtainMesh.castShadow = true;
    hairGroup.add(curtainMesh);
  }

  // Stray thin strand falling diagonally across her right temple/forehead (matches reference photo)
  const strayGeo = createHairRibbonGeometry(
    [
      new THREE.Vector3(-0.022, 0.132, 0.074),
      new THREE.Vector3(-0.056, 0.090, 0.092),
      new THREE.Vector3(-0.086, 0.036, 0.088),
      new THREE.Vector3(-0.098, -0.018, 0.072)
    ],
    [0.028, 0.022, 0.016, 0.010],
    [-0.3, -0.25, -0.2, -0.15]
  );
  const strayStrand = new THREE.Mesh(strayGeo, mats.hair);
  hairGroup.add(strayStrand);

  // Long front faceted hair locks draping down over chest on both sides
  const frontLocks = [
    // Right side (viewer's left) - outer & inner layers
    {
      pts: [
        [-0.096, 0.075, 0.044],
        [-0.114, -0.045, 0.062],
        [-0.128, -0.185, 0.088],
        [-0.132, -0.340, 0.106],
        [-0.118, -0.495, 0.098]
      ],
      w: [0.085, 0.095, 0.105, 0.096, 0.068],
      twist: [-0.85, -0.55, -0.25, -0.12, -0.05]
    },
    {
      pts: [
        [-0.098, 0.050, 0.008],
        [-0.126, -0.075, 0.028],
        [-0.145, -0.220, 0.062],
        [-0.154, -0.385, 0.084],
        [-0.142, -0.520, 0.074]
      ],
      w: [0.090, 0.098, 0.102, 0.090, 0.062],
      twist: [-1.1, -0.75, -0.45, -0.25, -0.15]
    },
    // Left side (viewer's right) - outer & inner layers
    {
      pts: [
        [0.096, 0.075, 0.044],
        [0.112, -0.045, 0.064],
        [0.118, -0.185, 0.092],
        [0.114, -0.345, 0.112],
        [0.104, -0.505, 0.104]
      ],
      w: [0.085, 0.095, 0.104, 0.095, 0.066],
      twist: [0.85, 0.52, 0.22, 0.10, 0.04]
    },
    {
      pts: [
        [0.098, 0.050, 0.008],
        [0.124, -0.075, 0.032],
        [0.140, -0.225, 0.068],
        [0.148, -0.390, 0.086],
        [0.136, -0.525, 0.078]
      ],
      w: [0.090, 0.098, 0.102, 0.088, 0.060],
      twist: [1.1, 0.72, 0.42, 0.22, 0.12]
    }
  ];

  for (const lock of frontLocks) {
    const geo = createHairRibbonGeometry(
      lock.pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
      lock.w,
      lock.twist
    );
    const mesh = new THREE.Mesh(geo, mats.hair);
    mesh.castShadow = true;
    hairGroup.add(mesh);
  }

  // Long back hair layers for full 360 mirror visibility
  for (let i = 0; i < 7; i++) {
    const t = (i / 6) * 2 - 1;
    const xBase = t * 0.105;
    const zBack = -0.098 + Math.abs(t) * 0.042;
    const lenVar = Math.abs(t) * 0.05;
    const geo = createHairRibbonGeometry(
      [
        new THREE.Vector3(xBase * 0.85, 0.095, zBack + 0.012),
        new THREE.Vector3(xBase * 1.15, -0.040, zBack - 0.014),
        new THREE.Vector3(xBase * 1.38, -0.205, zBack - 0.034),
        new THREE.Vector3(xBase * 1.48, -0.390 + lenVar, zBack - 0.038),
        new THREE.Vector3(xBase * 1.38, -0.545 + lenVar, zBack - 0.025)
      ],
      [0.095, 0.115, 0.122, 0.112, 0.082],
      [t * 0.4, t * 0.35, t * 0.28, t * 0.2, t * 0.15]
    );
    const mesh = new THREE.Mesh(geo, mats.hair);
    mesh.castShadow = true;
    hairGroup.add(mesh);
  }

  // Build arms with olive short jersey sleeves + bright yellow cuff bands
  function buildArm(side) {
    const isRightArm = side === -1; // -X is character's right arm (viewer's left)
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.185, 1.355, 0);

    // Shoulder sleeve cap + relaxed short sleeve
    const sleeveGeo = new THREE.CylinderGeometry(0.056, 0.072, 0.21, 8).toNonIndexed();
    sleeveGeo.computeVertexNormals();
    const sleeve = new THREE.Mesh(sleeveGeo, mats.oliveFlat);
    sleeve.position.set(side * 0.022, -0.082, 0);
    sleeve.rotation.z = side * 0.18;
    sleeve.castShadow = true;
    shoulder.add(sleeve);

    // Yellow sleeve cuff band
    const cuffGeo = new THREE.CylinderGeometry(0.070, 0.074, 0.030, 8).toNonIndexed();
    cuffGeo.computeVertexNormals();
    const cuff = new THREE.Mesh(cuffGeo, mats.yellowTrim);
    cuff.position.set(side * 0.038, -0.172, 0);
    cuff.rotation.z = side * 0.18;
    cuff.castShadow = true;
    shoulder.add(cuff);

    // Upper arm skin protruding slightly beneath sleeve
    const upperArmGeo = new THREE.CylinderGeometry(0.044, 0.038, 0.145, 7).toNonIndexed();
    upperArmGeo.computeVertexNormals();
    const upperArm = new THREE.Mesh(upperArmGeo, mats.skin);
    upperArm.position.set(side * 0.044, -0.220, 0);
    upperArm.rotation.z = side * 0.08;
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    // Elbow pivot
    const elbow = new THREE.Group();
    elbow.position.set(side * 0.052, -0.285, 0);
    shoulder.add(elbow);

    // Forearm (with subtle black/grey tattoo texture on right arm)
    const forearmGeo = new THREE.CylinderGeometry(0.038, 0.028, 0.265, 8).toNonIndexed();
    forearmGeo.computeVertexNormals();
    const forearm = new THREE.Mesh(forearmGeo, isRightArm ? mats.tattooArm : mats.skin);
    forearm.position.set(0, -0.132, 0);
    forearm.castShadow = true;
    elbow.add(forearm);

    // Dusty-pink/beige braided bracelet on right wrist
    if (isRightArm) {
      const braceletGroup = new THREE.Group();
      braceletGroup.position.set(0, -0.238, 0);
      const beadCount = 12;
      for (let i = 0; i < beadCount; i++) {
        const a = (i / beadCount) * Math.PI * 2;
        const bead = new THREE.Mesh(new THREE.OctahedronGeometry(0.0085, 0), mats.bracelet);
        bead.position.set(Math.cos(a) * 0.031, Math.sin(a * 3) * 0.0025, Math.sin(a) * 0.031);
        bead.rotation.set(a, a * 0.5, 0.4);
        braceletGroup.add(bead);
      }
      elbow.add(braceletGroup);
    }

    // Low-poly hand (palm + thumb + fingers wedge)
    const hand = new THREE.Group();
    hand.position.set(0, -0.275, 0);
    elbow.add(hand);

    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.072, 0.056), mats.skin);
    palm.position.set(0, -0.026, 0.004);
    palm.castShadow = true;
    hand.add(palm);

    const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.068, 0.050), mats.skin);
    fingers.position.set(0, -0.088, 0.006);
    fingers.rotation.z = side * -0.1;
    fingers.castShadow = true;
    hand.add(fingers);

    const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.044, 0.018), mats.skin);
    thumb.position.set(0, -0.032, 0.038);
    thumb.rotation.x = 0.45;
    hand.add(thumb);

    return { shoulder, elbow, hand };
  }

  const rightArm = buildArm(-1); // Character's right (-X)
  const leftArm = buildArm(1);   // Character's left (+X)
  upperBody.add(rightArm.shoulder);
  upperBody.add(leftArm.shoulder);

  // Legs (dark charcoal relaxed trousers + sneakers)
  function buildLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.088, 0.785, 0);

    const thighGeo = new THREE.CylinderGeometry(0.078, 0.064, 0.39, 8).toNonIndexed();
    thighGeo.computeVertexNormals();
    const thigh = new THREE.Mesh(thighGeo, mats.pants);
    thigh.position.set(0, -0.195, 0);
    thigh.castShadow = true;
    thigh.receiveShadow = true;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.set(0, -0.385, 0);
    hip.add(knee);

    const shinGeo = new THREE.CylinderGeometry(0.062, 0.052, 0.355, 8).toNonIndexed();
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

  // Apply reference pose on clone: right hand gently raised near hair/ear showing tattoo & bracelet
  function applyBasePose() {
    if (pose === 'reference') {
      rightArm.shoulder.rotation.set(-0.22, -0.18, -1.08);
      rightArm.elbow.rotation.set(-0.28, -0.25, -1.72);
      rightArm.hand.rotation.set(0.15, 0.4, -0.25);

      leftArm.shoulder.rotation.set(0.06, 0.0, 0.14);
      leftArm.elbow.rotation.set(-0.18, 0.0, 0.08);

      headGroup.rotation.set(-0.04, 0.10, -0.05);
      rightLeg.hip.rotation.set(-0.04, -0.08, -0.02);
      leftLeg.hip.rotation.set(0.04, 0.08, 0.02);
    } else {
      rightArm.shoulder.rotation.set(0.04, 0, -0.13);
      rightArm.elbow.rotation.set(-0.14, 0, -0.05);
      leftArm.shoulder.rotation.set(0.04, 0, 0.13);
      leftArm.elbow.rotation.set(-0.14, 0, 0.05);
    }
  }

  applyBasePose();

  let walkPhase = 0;

  function update(dt, anim = {}) {
    const {
      time = 0,
      isMoving = false,
      moveSpeed = 0,
      isGrounded = true,
      headPitch = 0
    } = anim;

    const breath = Math.sin(time * 2.0);
    upperBody.position.y = breath * 0.005;

    if (pose === 'reference') {
      // Subtle alive idle breathing & micro-head sway for the central clone
      headGroup.rotation.x = -0.04 + Math.sin(time * 1.1) * 0.02;
      headGroup.rotation.y = 0.10 + Math.sin(time * 0.65) * 0.045;
      headGroup.rotation.z = -0.05 + Math.cos(time * 0.8) * 0.015;
      rightArm.shoulder.rotation.z = -1.08 + breath * 0.018;
      leftArm.shoulder.rotation.z = 0.14 - breath * 0.012;
      return;
    }

    // Player character animation in mirrors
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
      rightArm.shoulder.rotation.z = -0.13 - breath * 0.01;
      leftArm.shoulder.rotation.z = 0.13 + breath * 0.01;
    }

    // Slight torso bob while walking
    bodyPivot.position.y = isMoving && isGrounded ? Math.abs(Math.sin(walkPhase)) * 0.025 * stride : 0;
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
