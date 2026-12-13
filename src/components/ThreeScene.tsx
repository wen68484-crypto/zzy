import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { LogoConfig } from '../types/cad';
import { generateEmblemShapes, generateLogoTextShapes } from '../utils/logoMath';
import { createCircuitSubstrateTexture, createPerimeterChipMeshes } from '../utils/circuitTexture';

interface ThreeSceneProps {
  config: LogoConfig;
  onSceneReady?: (api: {
    captureImage: (transparent?: boolean) => string;
    getMeshes: () => THREE.Mesh[];
    resetCamera: (preset?: string) => void;
  }) => void;
}

export const ThreeScene: React.FC<ThreeSceneProps> = ({ config, onSceneReady }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const logoGroupRef = useRef<THREE.Group | null>(null);
  const substrateMeshRef = useRef<THREE.Mesh | null>(null);
  const substrateMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const logoMaterialRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const logoMeshesRef = useRef<THREE.Mesh[]>([]);
  const chipsGroupRef = useRef<THREE.Group | null>(null);
  const animFrameRef = useRef<number>(0);
  const requestRenderRef = useRef<() => void>(() => {});

  // 1. Initial Scene Mount & WebGL Setup
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL as instructed by threejs skill
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xdce7f2);
    sceneRef.current = scene;

    // Camera matching reference photo angle (oblique high-angle perspective)
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 115, 125);
    camera.lookAt(0, -6, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.replaceChildren(renderer.domElement);
    rendererRef.current = renderer;

    // Studio Environment reflection using RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.04; // Don't flip below ground
    controls.minDistance = 25;
    controls.maxDistance = 350;
    controls.target.set(0, -6, 0);
    controlsRef.current = controls;

    // Coalesced Render on Demand
    let renderBusy = false;
    let renderDirty = false;
    const requestRender = () => {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      animFrameRef.current = requestAnimationFrame(() => {
        renderDirty = false;
        controls.update();
        renderer.render(scene, camera);
        renderBusy = false;
        if (renderDirty) requestRender();
      });
    };
    requestRenderRef.current = requestRender;
    controls.addEventListener('change', requestRender);

    // Studio Lighting Rig
    // 1. Warm/Neutral Key Light from upper right
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(70, 120, 80);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 10;
    keyLight.shadow.camera.far = 300;
    const d = 80;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    // 2. Cool Sky / Ground Fill
    const hemiLight = new THREE.HemisphereLight(0xe8f2ff, 0x90a8c0, 1.2);
    scene.add(hemiLight);

    // 3. Crisp Top-Rear Rim Light (creates the electric cyan specular edges on the logo)
    const rimLight = new THREE.DirectionalLight(0x70c0ff, 3.2);
    rimLight.position.set(-80, 140, -100);
    scene.add(rimLight);

    // 4. Subtle front bounce
    const frontBounce = new THREE.DirectionalLight(0xddeeff, 0.8);
    frontBounce.position.set(0, 30, 90);
    scene.add(frontBounce);

    // Substrate plane
    const substrateGeom = new THREE.PlaneGeometry(260, 260);
    const substrateMat = new THREE.MeshStandardMaterial({
      roughness: 0.42,
      metalness: 0.35,
    });
    substrateMatRef.current = substrateMat;

    const substrateMesh = new THREE.Mesh(substrateGeom, substrateMat);
    substrateMesh.rotation.x = -Math.PI / 2;
    substrateMesh.position.y = -0.01;
    substrateMesh.receiveShadow = true;
    scene.add(substrateMesh);
    substrateMeshRef.current = substrateMesh;

    // Contact shadow grounding plane
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 512;
    shadowCanvas.height = 512;
    const sCtx = shadowCanvas.getContext('2d')!;
    const radGrad = sCtx.createRadialGradient(256, 256, 20, 256, 256, 250);
    radGrad.addColorStop(0, 'rgba(0, 20, 50, 0.48)');
    radGrad.addColorStop(0.5, 'rgba(0, 20, 50, 0.22)');
    radGrad.addColorStop(1, 'rgba(0, 20, 50, 0)');
    sCtx.fillStyle = radGrad;
    sCtx.fillRect(0, 0, 512, 512);

    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    });
    const contactShadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), shadowMat);
    contactShadowMesh.rotation.x = -Math.PI / 2;
    contactShadowMesh.position.y = 0.02;
    scene.add(contactShadowMesh);

    // Group for logo emblem & text
    const logoGroup = new THREE.Group();
    scene.add(logoGroup);
    logoGroupRef.current = logoGroup;

    // Perimeter IC chips
    const chipsGroup = createPerimeterChipMeshes();
    scene.add(chipsGroup);
    chipsGroupRef.current = chipsGroup;

    // Resize handler
    const handleResize = () => {
      if (!container || !rendererRef.current || !cameraRef.current) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', handleResize);

    // Provide scene API
    if (onSceneReady) {
      onSceneReady({
        captureImage: (transparent = false) => {
          if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return '';
          const origBg = sceneRef.current.background;
          if (transparent) {
            sceneRef.current.background = null;
          }
          rendererRef.current.render(sceneRef.current, cameraRef.current);
          const dataUrl = rendererRef.current.domElement.toDataURL('image/png');
          sceneRef.current.background = origBg;
          rendererRef.current.render(sceneRef.current, cameraRef.current);
          return dataUrl;
        },
        getMeshes: () => logoMeshesRef.current,
        resetCamera: (preset = 'reference-isometric') => {
          if (!cameraRef.current || !controlsRef.current) return;
          if (preset === 'reference-isometric') {
            cameraRef.current.position.set(0, 115, 125);
            controlsRef.current.target.set(0, -6, 0);
          } else if (preset === 'top-blueprint') {
            cameraRef.current.position.set(0, 165, 0.001);
            controlsRef.current.target.set(0, 0, 0);
          } else if (preset === 'front-elevation') {
            cameraRef.current.position.set(0, 25, 140);
            controlsRef.current.target.set(0, -10, 0);
          } else if (preset === 'cinematic-macro') {
            cameraRef.current.position.set(-45, 35, 60);
            controlsRef.current.target.set(0, -5, 0);
          }
          controlsRef.current.update();
          requestRender();
        },
      });
    }

    requestRender();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrameRef.current);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  // 2. Update Substrate Textures when Substrate Preset changes
  useEffect(() => {
    if (!substrateMatRef.current) return;
    const { colorMap, bumpMap } = createCircuitSubstrateTexture(config.substratePreset);
    substrateMatRef.current.map = colorMap;
    substrateMatRef.current.bumpMap = bumpMap;
    substrateMatRef.current.bumpScale = 0.45;
    substrateMatRef.current.roughness = config.substrateRoughness;
    substrateMatRef.current.metalness = config.substrateMetalness;
    substrateMatRef.current.needsUpdate = true;

    // Update scene background tone to complement substrate
    if (sceneRef.current) {
      if (config.substratePreset === 'dark-silicon') {
        sceneRef.current.background = new THREE.Color(0x11161d);
      } else if (config.substratePreset === 'emerald-pcb') {
        sceneRef.current.background = new THREE.Color(0x0a2218);
      } else if (config.substratePreset === 'clean-white') {
        sceneRef.current.background = new THREE.Color(0xeef2f7);
      } else {
        sceneRef.current.background = new THREE.Color(0xdce7f2);
      }
    }

    if (chipsGroupRef.current) {
      chipsGroupRef.current.visible = config.showCircuitDetails;
    }

    requestRenderRef.current();
  }, [config.substratePreset, config.substrateRoughness, config.substrateMetalness, config.showCircuitDetails]);

  // 3. Rebuild 3D Logo Meshes on Geometry/Material changes
  useEffect(() => {
    const logoGroup = logoGroupRef.current;
    if (!logoGroup) return;

    // Dispose previous meshes
    logoGroup.clear();
    logoMeshesRef.current = [];

    // Create authentic Electroplated Cobalt Blue PBR Material
    const pbrMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(config.baseColor),
      metalness: config.metalness,
      roughness: config.roughness,
      clearcoat: config.clearcoat,
      clearcoatRoughness: config.clearcoatRoughness,
      reflectivity: 1.0,
      ior: 1.85,
      specularColor: new THREE.Color(config.specularColor),
      specularIntensity: 1.0,
    });
    logoMaterialRef.current = pbrMaterial;

    // Extrude Settings with realistic chamfer bevel
    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      steps: 1,
      depth: config.extrusionHeight,
      bevelEnabled: true,
      bevelThickness: config.bevelThickness,
      bevelSize: config.bevelSize,
      bevelOffset: 0,
      bevelSegments: config.bevelSegments,
    };

    // A. Generate Emblem Meshes
    const { shapes: emblemShapes } = generateEmblemShapes(config);
    emblemShapes.forEach((shape) => {
      const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geom.computeVertexNormals();

      const mesh = new THREE.Mesh(geom, pbrMaterial);
      // Lie flat on X-Z plane with Y as extrusion height (upwards)
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = 0.05;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      logoGroup.add(mesh);
      logoMeshesRef.current.push(mesh);
    });

    // B. Generate Typography Meshes ("logo")
    const { shapes: textShapes } = generateLogoTextShapes(
      config.text,
      config.fontSize,
      config.textOffsetY
    );

    textShapes.forEach((shape) => {
      const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geom.computeVertexNormals();

      const mesh = new THREE.Mesh(geom, pbrMaterial);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = 0.05;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      logoGroup.add(mesh);
      logoMeshesRef.current.push(mesh);
    });

    requestRenderRef.current();
  }, [
    config.emblemType,
    config.radius,
    config.innerStarRadius,
    config.starPointRadius,
    config.gapWidth,
    config.extrusionHeight,
    config.bevelThickness,
    config.bevelSize,
    config.bevelSegments,
    config.text,
    config.fontSize,
    config.textOffsetY,
    config.baseColor,
    config.specularColor,
    config.metalness,
    config.roughness,
    config.clearcoat,
    config.clearcoatRoughness,
  ]);

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-slate-900">
      {/* 3D WebGL Canvas Mount Container */}
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
};
