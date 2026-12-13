export interface LogoConfig {
  // Geometry parameters
  emblemType: '5-star' | '6-star' | '4-star' | '3-turbine' | 'custom';
  radius: number;           // outer radius in mm (default 36)
  innerStarRadius: number;   // star core inner radius in mm (default 10)
  starPointRadius: number;   // star point extension in mm (default 18)
  gapWidth: number;         // slit gap between petals in mm (default 2.4)
  cornerFillet: number;     // fillet radius for petal corners in mm (default 0.8)
  
  // 3D Extrusion
  extrusionHeight: number;  // thickness in mm (default 2.2)
  bevelThickness: number;   // bevel depth in mm (default 0.35)
  bevelSize: number;        // bevel inset in mm (default 0.35)
  bevelSegments: number;    // mesh bevel smoothness (default 4)
  
  // Typography
  text: string;             // default "logo"
  fontSize: number;         // default 28
  letterSpacing: number;    // default 2
  textOffsetY: number;      // distance from emblem center (default -38)
  
  // Materials
  materialPreset: 'cobalt-blue' | 'cyber-cyan' | 'titanium-gold' | 'mirror-chrome' | 'obsidian-black' | 'rose-copper';
  metalness: number;        // 0.0 - 1.0 (default 0.96)
  roughness: number;        // 0.0 - 1.0 (default 0.14)
  clearcoat: number;        // 0.0 - 1.0 (default 0.95)
  clearcoatRoughness: number; // default 0.08
  baseColor: string;        // hex color (default #004fe8)
  specularColor: string;    // hex color (default #5cb4ff)
  
  // Substrate / Environment
  substratePreset: 'ice-blue-wafer' | 'dark-silicon' | 'emerald-pcb' | 'clean-white';
  substrateRoughness: number; // default 0.45
  substrateMetalness: number; // default 0.25
  showCircuitDetails: boolean;// IC chips, micro-vias, bus tracks
  
  // Studio Lighting & Camera
  lightingPreset: 'studio-high-specular' | 'soft-box' | 'dramatic-rim' | 'clean-room';
  lightIntensity: number;   // default 1.2
  cameraPreset: 'reference-isometric' | 'top-blueprint' | 'front-elevation' | 'cinematic-macro';
}

export interface DimensionCallout {
  id: string;
  type: 'linear' | 'radial' | 'angular';
  label: string;
  value: string;
  p1: [number, number];
  p2: [number, number];
  textPos: [number, number];
}

export const DEFAULT_CONFIG: LogoConfig = {
  emblemType: '5-star',
  radius: 36,
  innerStarRadius: 10,
  starPointRadius: 17,
  gapWidth: 2.2,
  cornerFillet: 0.8,
  
  extrusionHeight: 2.4,
  bevelThickness: 0.35,
  bevelSize: 0.35,
  bevelSegments: 4,
  
  text: 'logo',
  fontSize: 28,
  letterSpacing: 2.5,
  textOffsetY: -38,
  
  materialPreset: 'cobalt-blue',
  metalness: 0.96,
  roughness: 0.15,
  clearcoat: 0.92,
  clearcoatRoughness: 0.06,
  baseColor: '#004ee0',
  specularColor: '#60b8ff',
  
  substratePreset: 'ice-blue-wafer',
  substrateRoughness: 0.42,
  substrateMetalness: 0.35,
  showCircuitDetails: true,
  
  lightingPreset: 'studio-high-specular',
  lightIntensity: 1.25,
  cameraPreset: 'reference-isometric',
};
