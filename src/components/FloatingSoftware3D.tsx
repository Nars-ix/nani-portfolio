import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface TileConfig {
  code: string;
  label: string;
  /** Normalized corner anchor (-1 or +1) */
  anchorX: -1 | 1;
  anchorY: -1 | 1;
  baseZ: number;
  rotation: [number, number, number];
  floatSpeed: number;
  floatAmp: number;
  phase: number;
  bgHex: string;
  bgDarkHex: string;
  accentHex: string;
  bodyHex: number;
  ringHex: number;
}

const SOFTWARE_TILES: TileConfig[] = [
  {
    code: 'Ps',
    label: 'PHOTOSHOP',
    anchorX: -1,
    anchorY: 1,
    baseZ: -0.35,
    rotation: [0.16, 0.32, -0.09],
    floatSpeed: 0.9,
    floatAmp: 0.2,
    phase: 0,
    bgHex: '#002440',
    bgDarkHex: '#001526',
    accentHex: '#31A8FF',
    bodyHex: 0x001e36,
    ringHex: 0x31a8ff,
  },
  {
    code: 'Ai',
    label: 'ILLUSTRATOR',
    anchorX: 1,
    anchorY: 1,
    baseZ: -0.3,
    rotation: [0.14, -0.34, 0.08],
    floatSpeed: 0.8,
    floatAmp: 0.22,
    phase: 1.6,
    bgHex: '#3D0700',
    bgDarkHex: '#260000',
    accentHex: '#FF9A00',
    bodyHex: 0x330000,
    ringHex: 0xff9a00,
  },
  {
    code: 'Ae',
    label: 'AFTER EFFECTS',
    anchorX: -1,
    anchorY: -1,
    baseZ: -0.25,
    rotation: [-0.14, 0.26, 0.1],
    floatSpeed: 1.0,
    floatAmp: 0.19,
    phase: 3.1,
    bgHex: '#00006B',
    bgDarkHex: '#000042',
    accentHex: '#9999FF',
    bodyHex: 0x00005b,
    ringHex: 0x9999ff,
  },
  {
    code: 'Pr',
    label: 'PREMIERE PRO',
    anchorX: 1,
    anchorY: -1,
    baseZ: -0.25,
    rotation: [-0.14, -0.28, -0.09],
    floatSpeed: 0.85,
    floatAmp: 0.2,
    phase: 4.5,
    bgHex: '#180054',
    bgDarkHex: '#0B0033',
    accentHex: '#EA77FF',
    bodyHex: 0x16004a,
    ringHex: 0xea77ff,
  },
];

function createRoundedBoxShape(size: number, radius: number) {
  const s = new THREE.Shape();
  const half = size / 2;
  const r = radius;
  s.moveTo(-half + r, -half);
  s.lineTo(half - r, -half);
  s.quadraticCurveTo(half, -half, half, -half + r);
  s.lineTo(half, half - r);
  s.quadraticCurveTo(half, half, half - r, half);
  s.lineTo(-half + r, half);
  s.quadraticCurveTo(-half, half, -half, half - r);
  s.lineTo(-half, -half + r);
  s.quadraticCurveTo(-half, -half, -half + r, -half);
  return s;
}

function createBadgeTexture(cfg: TileConfig): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const bgGrad = ctx.createLinearGradient(0, 0, size, size);
  bgGrad.addColorStop(0, cfg.bgHex);
  bgGrad.addColorStop(1, cfg.bgDarkHex);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  const glow = ctx.createRadialGradient(size / 2, size / 2, 16, size / 2, size / 2, 240);
  glow.addColorStop(0, `${cfg.accentHex}3D`);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  const pad = 26;
  const rad = 60;
  ctx.strokeStyle = cfg.accentHex;
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.roundRect(pad, pad, size - pad * 2, size - pad * 2, rad);
  ctx.stroke();

  ctx.fillStyle = cfg.accentHex;
  ctx.font = '700 230px "Space Grotesk", "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(cfg.code, size / 2, size / 2 - 14);

  ctx.fillStyle = cfg.accentHex;
  ctx.globalAlpha = 0.85;
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.fillText(cfg.label, size / 2, size - 78);
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function FloatingSoftware3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = '';

    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.2);
    rimLight.position.set(-6, -4, 4);
    scene.add(rimLight);

    const tileShape = createRoundedBoxShape(1.3, 0.24);
    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.24,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.055,
    };
    const bodyGeometry = new THREE.ExtrudeGeometry(tileShape, extrudeSettings);
    bodyGeometry.center();

    const facePlaneGeo = new THREE.PlaneGeometry(1.2, 1.2);

    interface TileInstance {
      group: THREE.Group;
      config: TileConfig;
      basePos: THREE.Vector3;
      hoverProgress: number;
      rimMesh: THREE.Mesh;
    }

    const tiles: TileInstance[] = [];
    const hitTargets: THREE.Object3D[] = [];

    SOFTWARE_TILES.forEach((cfg, idx) => {
      const group = new THREE.Group();

      const bodyMat = new THREE.MeshStandardMaterial({
        color: cfg.bodyHex,
        emissive: cfg.bodyHex,
        emissiveIntensity: 0.45,
        metalness: 0.4,
        roughness: 0.28,
      });

      const bodyMesh = new THREE.Mesh(bodyGeometry, bodyMat);
      bodyMesh.userData.tileIndex = idx;
      group.add(bodyMesh);
      hitTargets.push(bodyMesh);

      const frontTex = createBadgeTexture(cfg);
      const frontMat = new THREE.MeshBasicMaterial({ map: frontTex });
      const frontFace = new THREE.Mesh(facePlaneGeo, frontMat);
      frontFace.position.z = 0.18;
      frontFace.userData.tileIndex = idx;
      group.add(frontFace);
      hitTargets.push(frontFace);

      const backFace = new THREE.Mesh(facePlaneGeo, frontMat);
      backFace.position.z = -0.18;
      backFace.rotation.y = Math.PI;
      group.add(backFace);

      const ringGeo = new THREE.RingGeometry(0.88, 0.93, 40);
      const ringMat = new THREE.MeshBasicMaterial({
        color: cfg.ringHex,
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
      });
      const rimMesh = new THREE.Mesh(ringGeo, ringMat);
      rimMesh.position.z = -0.05;
      group.add(rimMesh);

      group.rotation.set(...cfg.rotation);
      scene.add(group);

      tiles.push({
        group,
        config: cfg,
        basePos: new THREE.Vector3(0, 0, cfg.baseZ),
        hoverProgress: 0,
        rimMesh,
      });
    });

    const particleCount = 48;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.03,
      transparent: true,
      opacity: 0.26,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Frustum-exact layout: guarantees all 4 big 3D tiles stay inside ANY screen (mobile & desktop)
    const updateResponsiveLayout = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const aspect = w / h;

      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      const isMobile = w < 768;
      const isTablet = w >= 768 && w < 1180;

      // Exact visible half-height and half-width at z = 0
      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const halfW = halfH * aspect;

      // Big, bold 3D icons on mobile (0.78) AND desktop (0.86)
      const tileScale = isMobile ? 0.78 : isTablet ? 0.76 : 0.86;
      const posX = isMobile ? halfW * 0.6 : Math.min(halfW * 0.76, 4.9);
      const posY = isMobile ? halfH * 0.62 : Math.min(halfH * 0.58, 1.85);

      tiles.forEach((t) => {
        t.basePos.set(
          t.config.anchorX * posX,
          t.config.anchorY * posY,
          t.config.baseZ
        );
        t.group.scale.setScalar(tileScale);
      });
    };

    updateResponsiveLayout();

    const pointer = new THREE.Vector2(0, 0);
    const targetPointer = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let hoveredIndex: number | null = null;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    const onPointerMove = (e: PointerEvent) => {
      if (isCoarsePointer) return;
      const rect = container.getBoundingClientRect();
      targetPointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetPointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', updateResponsiveLayout);

    let animId = 0;
    let isVisible = true;
    const clock = new THREE.Clock();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && animId === 0) {
          clock.getDelta();
          animate();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const animate = () => {
      if (!isVisible) {
        animId = 0;
        return;
      }
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (targetPointer.x - pointer.x) * 0.06;
      pointer.y += (targetPointer.y - pointer.y) * 0.06;

      if (!isCoarsePointer) {
        raycaster.setFromCamera(pointer, camera);
        const intersects = raycaster.intersectObjects(hitTargets, false);
        hoveredIndex =
          intersects.length > 0 && typeof intersects[0].object.userData.tileIndex === 'number'
            ? intersects[0].object.userData.tileIndex
            : null;
      }

      camera.position.x = pointer.x * 0.3;
      camera.position.y = pointer.y * 0.22;
      camera.lookAt(0, 0, 0);

      tiles.forEach((tile, idx) => {
        const isHovered = hoveredIndex === idx;
        tile.hoverProgress += ((isHovered ? 1 : 0) - tile.hoverProgress) * 0.1;

        const floatY =
          Math.sin(t * tile.config.floatSpeed + tile.config.phase) * tile.config.floatAmp;
        const floatX =
          Math.cos(t * tile.config.floatSpeed * 0.65 + tile.config.phase) * 0.08;

        tile.group.position.x = tile.basePos.x + floatX + pointer.x * 0.16;
        tile.group.position.y = tile.basePos.y + floatY + pointer.y * 0.16;
        tile.group.position.z = tile.basePos.z + tile.hoverProgress * 0.5;

        tile.group.rotation.x =
          tile.config.rotation[0] +
          Math.sin(t * 0.6 + tile.config.phase) * 0.14 -
          pointer.y * 0.26;
        tile.group.rotation.y =
          tile.config.rotation[1] +
          Math.cos(t * 0.5 + tile.config.phase) * 0.2 +
          pointer.x * 0.3 +
          tile.hoverProgress * 0.35;
        tile.group.rotation.z =
          tile.config.rotation[2] + Math.sin(t * 0.42 + tile.config.phase) * 0.06;

        const mat = tile.rimMesh.material as THREE.MeshBasicMaterial;
        mat.opacity = 0.16 + tile.hoverProgress * 0.5;
        tile.rimMesh.scale.setScalar(1 + tile.hoverProgress * 0.16);
      });

      particles.rotation.y = t * 0.02;
      particles.rotation.x = t * 0.01;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      observer.disconnect();
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', updateResponsiveLayout);
      renderer.dispose();
      bodyGeometry.dispose();
      facePlaneGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      aria-hidden="true"
    />
  );
}
