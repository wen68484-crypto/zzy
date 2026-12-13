import * as THREE from 'three';
import { LogoConfig } from '../types/cad';
import { generateEmblemShapes, generateLogoTextShapes } from './logoMath';

/**
 * Generates production-ready CAD vector SVG with layered cutlines, dimensions and fiducials
 */
export function generateProductionSVG(config: LogoConfig, options: {
  includeDimensions?: boolean;
  includeCutlinesOnly?: boolean;
  viewBoxSize?: number;
} = {}): string {
  const { includeDimensions = true, includeCutlinesOnly = false, viewBoxSize = 240 } = options;
  const half = viewBoxSize / 2;

  const { svgPaths: emblemPaths } = generateEmblemShapes(config);
  const { svgPaths: textPaths } = generateLogoTextShapes(config.text, config.fontSize, config.textOffsetY);

  const primaryFill = includeCutlinesOnly ? 'none' : config.baseColor;
  const strokeColor = includeCutlinesOnly ? '#e11d48' : '#002888';
  const strokeWidth = includeCutlinesOnly ? '0.25' : '0.5';

  let svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-half} ${-half} ${viewBoxSize} ${viewBoxSize}" width="${viewBoxSize}mm" height="${viewBoxSize}mm">
  <defs>
    <style>
      .die-cut { fill: ${primaryFill}; stroke: ${strokeColor}; stroke-width: ${strokeWidth}; stroke-linejoin: round; }
      .dim-line { stroke: #64748b; stroke-width: 0.35; stroke-dasharray: 2,1; }
      .dim-arrow { fill: #475569; }
      .dim-text { font-family: 'JetBrains Mono', monospace; font-size: 3.5px; fill: #334155; }
      .center-mark { stroke: #94a3b8; stroke-width: 0.3; stroke-dasharray: 4,2; }
      .fiducial { stroke: #0284c7; stroke-width: 0.4; fill: none; }
    </style>
  </defs>

  <!-- Layer 0: Alignment & Centerlines -->
  <g id="layer-centerlines">
    <line x1="${-half + 10}" y1="0" x2="${half - 10}" y2="0" class="center-mark" />
    <line x1="0" y1="${-half + 10}" x2="0" y2="${half - 10}" class="center-mark" />
    <circle cx="0" cy="0" r="1.5" class="center-mark" />
  </g>

  <!-- Layer 1: Die-Cut Emblem (5-Petal Star) -->
  <g id="layer-emblem-contour">
    ${emblemPaths.map((p, i) => `<path d="${p}" class="die-cut" data-petal="${i + 1}" />`).join('\n    ')}
  </g>

  <!-- Layer 2: Typography Cutline -->
  <g id="layer-typography-contour">
    ${textPaths.map((p, i) => `<path d="${p}" class="die-cut" data-char="${i + 1}" />`).join('\n    ')}
  </g>
`;

  if (includeDimensions) {
    const r = config.radius;
    const rIn = config.innerStarRadius;
    const rPt = config.starPointRadius;
    const gap = config.gapWidth;

    svg += `
  <!-- Layer 3: Engineering Dimension Markings (mm) -->
  <g id="layer-dimensions">
    <!-- Outer Diameter Callout -->
    <line x1="0" y1="0" x2="${(r * 1.15).toFixed(2)}" y2="${(-r * 1.15).toFixed(2)}" class="dim-line" />
    <line x1="${(r * 1.15).toFixed(2)}" y1="${(-r * 1.15).toFixed(2)}" x2="${(r * 1.15 + 18).toFixed(2)}" y2="${(-r * 1.15).toFixed(2)}" class="dim-line" />
    <text x="${(r * 1.15 + 2).toFixed(2)}" y="${(-r * 1.15 - 1.5).toFixed(2)}" class="dim-text">Ø ${(r * 2).toFixed(1)} mm [R${r.toFixed(1)}]</text>

    <!-- Star Core Callout -->
    <circle cx="0" cy="0" r="${rIn.toFixed(2)}" class="dim-line" />
    <text x="2" y="${(-rIn - 2).toFixed(2)}" class="dim-text">Star Core R${rIn.toFixed(1)} mm</text>

    <!-- Slot Gap Callout -->
    <text x="2" y="${(-r + 14).toFixed(2)}" class="dim-text">Gap ${gap.toFixed(2)} mm</text>

    <!-- Extrusion Height & Bevel Specification Box -->
    <g transform="translate(${-half + 12}, ${half - 28})">
      <rect x="0" y="0" width="86" height="20" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.3" rx="1" />
      <text x="3" y="5" class="dim-text" font-weight="bold">ENGINEERING SPECIFICATIONS</text>
      <text x="3" y="9.5" class="dim-text">Extrusion H: ${config.extrusionHeight.toFixed(2)} mm | Bevel: ${config.bevelSize.toFixed(2)} mm × 45°</text>
      <text x="3" y="14" class="dim-text">Process: Electroplated Cobalt Blue (PVD / Anodized)</text>
      <text x="3" y="18.5" class="dim-text">Tolerance: ±0.05 mm | Substrate: High-Purity Silicon Wafer</text>
    </g>
  </g>
`;
  }

  // Fiducial crosshairs at 4 corners
  const fOff = half - 15;
  svg += `
  <!-- Layer 4: Fiducial Registration Marks -->
  <g id="layer-fiducials">
    ${[[-fOff, -fOff], [fOff, -fOff], [-fOff, fOff], [fOff, fOff]].map(([fx, fy]) => `
      <g transform="translate(${fx}, ${fy})">
        <circle cx="0" cy="0" r="3" class="fiducial" />
        <circle cx="0" cy="0" r="0.6" fill="#0284c7" />
        <line x1="-5" y1="0" x2="5" y2="0" class="fiducial" />
        <line x1="0" y1="-5" x2="0" y2="5" class="fiducial" />
      </g>`).join('\n')}
  </g>
</svg>`;

  return svg;
}

/**
 * Exports Three.js geometry mesh objects to standard Wavefront .OBJ format
 */
export function exportMeshesToOBJ(meshes: THREE.Mesh[]): string {
  let output = `# 3D Metallic Chip Logo - Master OBJ Export\n`;
  output += `# Units: Millimeters (mm)\n`;
  output += `# Generated: ${new Date().toISOString()}\n\n`;

  let vertexOffset = 1;

  meshes.forEach((mesh, index) => {
    mesh.updateMatrixWorld(true);
    const geom = mesh.geometry.clone();
    geom.applyMatrix4(mesh.matrixWorld);

    const pos = geom.getAttribute('position');
    const norm = geom.getAttribute('normal');

    output += `g Object_${index + 1}\n`;
    output += `o Mesh_${index + 1}\n`;

    // Vertices
    for (let i = 0; i < pos.count; i++) {
      output += `v ${pos.getX(i).toFixed(4)} ${pos.getY(i).toFixed(4)} ${pos.getZ(i).toFixed(4)}\n`;
    }

    // Normals
    if (norm) {
      for (let i = 0; i < norm.count; i++) {
        output += `vn ${norm.getX(i).toFixed(4)} ${norm.getY(i).toFixed(4)} ${norm.getZ(i).toFixed(4)}\n`;
      }
    }

    // Faces
    const indexAttr = geom.getIndex();
    if (indexAttr) {
      for (let i = 0; i < indexAttr.count; i += 3) {
        const a = indexAttr.getX(i) + vertexOffset;
        const b = indexAttr.getX(i + 1) + vertexOffset;
        const c = indexAttr.getX(i + 2) + vertexOffset;
        output += norm ? `f ${a}//${a} ${b}//${b} ${c}//${c}\n` : `f ${a} ${b} ${c}\n`;
      }
    } else {
      for (let i = 0; i < pos.count; i += 3) {
        const a = i + vertexOffset;
        const b = i + 1 + vertexOffset;
        const c = i + 2 + vertexOffset;
        output += norm ? `f ${a}//${a} ${b}//${b} ${c}//${c}\n` : `f ${a} ${b} ${c}\n`;
      }
    }

    vertexOffset += pos.count;
    geom.dispose();
  });

  return output;
}

/**
 * Downloads a string as a file
 */
export function downloadFile(content: string, filename: string, mimeType: string = 'text/plain') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
