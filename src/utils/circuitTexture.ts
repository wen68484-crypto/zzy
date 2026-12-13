import * as THREE from 'three';

/**
 * Procedurally generates high-resolution microchip circuit substrate textures
 * matching the user's reference photo (pale icy silver-blue semiconductor wafer).
 */
export function createCircuitSubstrateTexture(preset: string): {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 2048;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  // 1. Base palette selection
  let baseBg = '#e3ebf4';
  let traceColor = '#c7d6e6';
  let viaColor = '#9eb6cc';
  let padColor = '#b5c8dc';
  let lineAccent = '#ffffff';

  if (preset === 'dark-silicon') {
    baseBg = '#181e26';
    traceColor = '#242f3d';
    viaColor = '#3b4c60';
    padColor = '#2e3d50';
    lineAccent = '#4d627c';
  } else if (preset === 'emerald-pcb') {
    baseBg = '#0c3826';
    traceColor = '#134c34';
    viaColor = '#d4af37';
    padColor = '#c5a028';
    lineAccent = '#1e6648';
  } else if (preset === 'clean-white') {
    baseBg = '#f4f6fa';
    traceColor = '#e1e5ee';
    viaColor = '#c0c8d8';
    padColor = '#d0d8e6';
    lineAccent = '#ffffff';
  }

  // Background fill
  ctx.fillStyle = baseBg;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Subtle wafer gradient
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.25)');
  grad.addColorStop(1, 'rgba(0, 40, 80, 0.05)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // 2. Fine circuit grid & stepped ground channels
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = traceColor;
  bCtx.lineWidth = 1.5;
  bCtx.strokeStyle = '#606060';

  const gridStep = 48;
  for (let x = 0; x < size; x += gridStep) {
    if (x % (gridStep * 4) === 0) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();

      bCtx.beginPath();
      bCtx.moveTo(x, 0);
      bCtx.lineTo(x, size);
      bCtx.stroke();
    }
  }

  for (let y = 0; y < size; y += gridStep) {
    if (y % (gridStep * 4) === 0) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();

      bCtx.beginPath();
      bCtx.moveTo(0, y);
      bCtx.lineTo(size, y);
      bCtx.stroke();
    }
  }

  // 3. Dense Micro-Via Arrays (dot matrix clusters like in reference photo)
  ctx.fillStyle = viaColor;
  bCtx.fillStyle = '#404040';

  const viaClusters = [
    { x: 300, y: 380, rows: 12, cols: 16, step: 16, r: 2.5 },
    { x: 1400, y: 350, rows: 16, cols: 20, step: 16, r: 2.5 },
    { x: 350, y: 1450, rows: 14, cols: 18, step: 16, r: 2.5 },
    { x: 1350, y: 1400, rows: 12, cols: 24, step: 16, r: 2.5 },
    { x: 800, y: 1700, rows: 8, cols: 32, step: 16, r: 2.5 },
    { x: 200, y: 900, rows: 20, cols: 8, step: 16, r: 2.5 },
    { x: 1750, y: 850, rows: 24, cols: 8, step: 16, r: 2.5 },
  ];

  viaClusters.forEach((cluster) => {
    // Subtle background pad box
    ctx.fillStyle = padColor;
    ctx.fillRect(
      cluster.x - 10,
      cluster.y - 10,
      cluster.cols * cluster.step + 20,
      cluster.rows * cluster.step + 20
    );

    ctx.fillStyle = viaColor;
    for (let r = 0; r < cluster.rows; r++) {
      for (let c = 0; c < cluster.cols; c++) {
        const vx = cluster.x + c * cluster.step;
        const vy = cluster.y + r * cluster.step;

        ctx.beginPath();
        ctx.arc(vx, vy, cluster.r, 0, Math.PI * 2);
        ctx.fill();

        bCtx.beginPath();
        bCtx.arc(vx, vy, cluster.r, 0, Math.PI * 2);
        bCtx.fill();
      }
    }
  });

  // 4. Stepped IC Bus Lines with 45° bends (as seen in photo)
  const drawBus = (
    startX: number,
    startY: number,
    lines: number,
    spacing: number,
    points: [number, number][]
  ) => {
    for (let i = 0; i < lines; i++) {
      const offset = (i - lines / 2) * spacing;
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = traceColor;
      bCtx.lineWidth = 2.2;
      bCtx.strokeStyle = '#a0a0a0';

      ctx.beginPath();
      bCtx.beginPath();
      ctx.moveTo(startX + offset, startY);
      bCtx.moveTo(startX + offset, startY);

      points.forEach(([dx, dy]) => {
        ctx.lineTo(startX + offset + dx, startY + dy);
        bCtx.lineTo(startX + offset + dx, startY + dy);
      });

      ctx.stroke();
      bCtx.stroke();
    }
  };

  // Draw bus track bundles
  drawBus(180, 200, 6, 8, [
    [0, 500],
    [120, 620],
    [120, 950],
  ]);
  drawBus(1850, 220, 6, 8, [
    [0, 480],
    [-150, 630],
    [-150, 1100],
  ]);
  drawBus(600, 180, 8, 8, [
    [0, 250],
    [200, 450],
    [600, 450],
  ]);

  // 5. Laser-etched boundary boxes & fiducial crosshairs
  const fiducials = [
    [200, 200],
    [1848, 200],
    [200, 1848],
    [1848, 1848],
    [1024, 150],
    [1024, 1898],
  ];

  ctx.strokeStyle = lineAccent;
  ctx.lineWidth = 2;
  fiducials.forEach(([fx, fy]) => {
    // Crosshair
    ctx.beginPath();
    ctx.moveTo(fx - 18, fy);
    ctx.lineTo(fx + 18, fy);
    ctx.moveTo(fx, fy - 18);
    ctx.lineTo(fx, fy + 18);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(fx, fy, 10, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Create Three.js textures
  const colorMap = new THREE.CanvasTexture(canvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { colorMap, bumpMap };
}

/**
 * Creates 3D IC package chips placed along the board perimeter (as in reference image)
 */
export function createPerimeterChipMeshes(): THREE.Group {
  const group = new THREE.Group();

  // Chip material: matte dark charcoal plastic package
  const chipMaterial = new THREE.MeshStandardMaterial({
    color: 0x1a212b,
    roughness: 0.75,
    metalness: 0.1,
  });

  // Pin material: shiny silver solder pins
  const pinMaterial = new THREE.MeshStandardMaterial({
    color: 0xdde6ed,
    roughness: 0.2,
    metalness: 0.95,
  });

  // SMD Capacitor material (small ceramic beige/silver blocks)
  const smdCapMaterial = new THREE.MeshStandardMaterial({
    color: 0xb89868,
    roughness: 0.4,
    metalness: 0.4,
  });

  const smdSilverMaterial = new THREE.MeshStandardMaterial({
    color: 0xe0e6ed,
    roughness: 0.25,
    metalness: 0.9,
  });

  // Helper to build a SOIC / QFP chip with side pins
  const makeChip = (
    w: number,
    h: number,
    d: number,
    pinsPerSide: number,
    x: number,
    y: number,
    z: number,
    rotZ: number = 0
  ) => {
    const chipGroup = new THREE.Group();

    // Body
    const bodyGeom = new THREE.BoxGeometry(w, d, h);
    const bodyMesh = new THREE.Mesh(bodyGeom, chipMaterial);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    chipGroup.add(bodyMesh);

    // Beveled corner / pin 1 dot marker
    const dotGeom = new THREE.CylinderGeometry(0.8, 0.8, 0.2, 16);
    const dotMesh = new THREE.Mesh(
      dotGeom,
      new THREE.MeshBasicMaterial({ color: 0x0f141a })
    );
    dotMesh.position.set(-w / 2 + 2, d / 2 + 0.1, -h / 2 + 2);
    chipGroup.add(dotMesh);

    // Pins on left and right sides
    const pinW = 2.2;
    const pinH = 0.8;
    const pinD = 0.35;
    const pinSpacing = h / (pinsPerSide + 1);

    for (let i = 1; i <= pinsPerSide; i++) {
      const pinZ = -h / 2 + i * pinSpacing;

      // Left pin
      const pGeomL = new THREE.BoxGeometry(pinW, pinD, pinH);
      const pMeshL = new THREE.Mesh(pGeomL, pinMaterial);
      pMeshL.position.set(-w / 2 - pinW / 2 + 0.3, -d / 2 + pinD / 2, pinZ);
      pMeshL.castShadow = true;
      chipGroup.add(pMeshL);

      // Right pin
      const pMeshR = new THREE.Mesh(pGeomL, pinMaterial);
      pMeshR.position.set(w / 2 + pinW / 2 - 0.3, -d / 2 + pinD / 2, pinZ);
      pMeshR.castShadow = true;
      chipGroup.add(pMeshR);
    }

    chipGroup.position.set(x, y, z);
    chipGroup.rotation.z = rotZ;
    return chipGroup;
  };

  // Place IC chips around the perimeter matching the reference photo!
  // Top-left chip (SOIC-16)
  group.add(makeChip(16, 26, 3.2, 8, -65, 1.6, -70, Math.PI * 0.05));
  // Left-edge chip (SOIC-12)
  group.add(makeChip(14, 20, 2.8, 6, -72, 1.4, 20, -Math.PI * 0.02));
  // Bottom-left chip (SOIC-16)
  group.add(makeChip(18, 28, 3.5, 9, -60, 1.75, 80, -Math.PI * 0.04));
  // Bottom-right chip (SOIC-16)
  group.add(makeChip(18, 28, 3.5, 9, 62, 1.75, 85, Math.PI * 0.03));
  // Top-right chip
  group.add(makeChip(16, 22, 3.0, 7, 68, 1.5, -65, -Math.PI * 0.05));

  // Small rectangular SMD capacitors/resistors scattered realistically
  const smdPositions = [
    { x: -50, z: -40, w: 3, h: 5 },
    { x: -45, z: -35, w: 3, h: 5 },
    { x: 48, z: -35, w: 4, h: 6 },
    { x: 55, z: 30, w: 4, h: 7 },
    { x: -48, z: 45, w: 3, h: 5 },
    { x: 50, z: -10, w: 3, h: 5 },
    { x: -35, z: 75, w: 4, h: 6 },
  ];

  smdPositions.forEach((s) => {
    const smdGroup = new THREE.Group();
    // Body
    const bGeom = new THREE.BoxGeometry(s.w, 1.2, s.h);
    const bMesh = new THREE.Mesh(bGeom, smdCapMaterial);
    bMesh.position.y = 0.6;
    bMesh.castShadow = true;
    smdGroup.add(bMesh);

    // End caps
    const capGeom = new THREE.BoxGeometry(s.w + 0.1, 1.25, 1.1);
    const cap1 = new THREE.Mesh(capGeom, smdSilverMaterial);
    cap1.position.set(0, 0.6, -s.h / 2 + 0.55);
    smdGroup.add(cap1);

    const cap2 = new THREE.Mesh(capGeom, smdSilverMaterial);
    cap2.position.set(0, 0.6, s.h / 2 - 0.55);
    smdGroup.add(cap2);

    smdGroup.position.set(s.x, 0, s.z);
    group.add(smdGroup);
  });

  return group;
}
