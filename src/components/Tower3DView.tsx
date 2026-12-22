import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Pause, Play, RotateCcw, RotateCw } from 'lucide-react';
import { Tower, TowerColorPreset } from '../types';
import { getPlantById, getPocketDisplayName } from '../data/plants';
import { resolveTierColor } from '../data/towerColors';
import { getPlantSpriteTexture } from '../utils/plantTextures';

interface Tower3DViewProps {
  tower: Tower;
  color: TowerColorPreset;
  activeTierIndex: number;
  onSelectTier: (tierIndex: number) => void;
  onSelectPocket: (tierIndex: number, pocketIndex: number) => void;
}

export const Tower3DView: React.FC<Tower3DViewProps> = ({
  tower,
  color,
  activeTierIndex,
  onSelectTier,
  onSelectPocket,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [autoSpin, setAutoSpin] = useState(false);

  // Refs for latest callbacks & state inside animation/pointer loops
  const autoSpinRef = useRef(autoSpin);
  autoSpinRef.current = autoSpin;

  const onSelectTierRef = useRef(onSelectTier);
  onSelectTierRef.current = onSelectTier;

  const onSelectPocketRef = useRef(onSelectPocket);
  onSelectPocketRef.current = onSelectPocket;

  const rotationRef = useRef(0.45 + ((tower.rotationDeg ?? 0) * Math.PI) / 180);
  const velocityRef = useRef(0);
  const activeTierRef = useRef(activeTierIndex);
  activeTierRef.current = activeTierIndex;

  useEffect(() => {
    rotationRef.current = 0.45 + ((tower.rotationDeg ?? 0) * Math.PI) / 180;
  }, [tower.id, tower.rotationDeg]);

  const tierRingsRef = useRef<THREE.Mesh[]>([]);

  // Update active tier ring highlight without rebuilding the whole 3D scene
  useEffect(() => {
    tierRingsRef.current.forEach((ring, idx) => {
      ring.visible = idx === activeTierIndex;
    });
  }, [activeTierIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 280;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();

    const tierCount = tower.tiers.length;
    const tierHeight = 0.84;
    const totalSpan = tierCount * tierHeight + 1.55; // includes reservoir + base + top sprites

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    const fovRad = THREE.MathUtils.degToRad(camera.fov);
    const fitDist = (totalSpan / 2) / Math.tan(fovRad / 2);
    // Account for narrow/portrait aspect ratios if needed, plus comfortable margin
    const camDist = Math.max(7.2, fitDist * 1.18);
    camera.position.set(0, totalSpan * 0.1 + 0.9, camDist);
    camera.lookAt(0, -0.05, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.15);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdce8dc, 0.55);
    fillLight.position.set(-5, 2, -3);
    scene.add(fillLight);

    const towerGroup = new THREE.Group();
    scene.add(towerGroup);

    const mainMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(color.hex),
      roughness: 0.52,
      metalness: 0.05,
    });
    const shadeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(color.shadeHex),
      roughness: 0.65,
      metalness: 0.05,
    });
    const highlightMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(color.highlightHex),
      roughness: 0.45,
      metalness: 0.05,
    });
    const soilMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3b281c'),
      roughness: 0.95,
    });
    const baseMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#3a3e42'),
      roughness: 0.6,
      metalness: 0.2,
    });
    const activeRingMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#1e2920'),
      side: THREE.DoubleSide,
    });

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [
      mainMat,
      shadeMat,
      highlightMat,
      soilMat,
      baseMat,
      activeRingMat,
    ];
    const interactiveMeshes: THREE.Object3D[] = [];
    tierRingsRef.current = [];

    const yTop = (tierCount * tierHeight) / 2;

    // Top Water Reservoir
    const reservoirGeo = new THREE.CylinderGeometry(0.86, 0.72, 0.34, 18);
    disposableGeometries.push(reservoirGeo);
    const reservoir = new THREE.Mesh(reservoirGeo, mainMat);
    reservoir.position.y = yTop + 0.24;
    towerGroup.add(reservoir);

    const capGeo = new THREE.CylinderGeometry(0.32, 0.36, 0.08, 16);
    disposableGeometries.push(capGeo);
    const cap = new THREE.Mesh(capGeo, shadeMat);
    cap.position.y = yTop + 0.42;
    towerGroup.add(cap);

    // Shared pocket geometries
    const pocketBodyGeo = new THREE.CylinderGeometry(0.34, 0.26, 0.56, 8);
    const soilGeo = new THREE.CircleGeometry(0.28, 12);
    const leafGeo = new THREE.ConeGeometry(0.11, 0.24, 5);
    const tierBodyGeo = new THREE.CylinderGeometry(1.06, 0.94, tierHeight - 0.06, 6);
    const rimGeo = new THREE.TorusGeometry(1.04, 0.045, 8, 24);
    const activeRingGeo = new THREE.TorusGeometry(1.36, 0.035, 8, 36);
    disposableGeometries.push(pocketBodyGeo, soilGeo, leafGeo, tierBodyGeo, rimGeo, activeRingGeo);

    const foliageMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#4d9452'),
      roughness: 0.75,
    });
    disposableMaterials.push(foliageMat);

    const mainMatCache = new Map<string, THREE.MeshStandardMaterial>([[color.hex, mainMat]]);
    const highlightMatCache = new Map<string, THREE.MeshStandardMaterial>([
      [color.highlightHex, highlightMat],
    ]);

    function getTierMainMat(hex: string): THREE.MeshStandardMaterial {
      let mat = mainMatCache.get(hex);
      if (!mat) {
        mat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(hex),
          roughness: 0.52,
          metalness: 0.05,
        });
        mainMatCache.set(hex, mat);
        disposableMaterials.push(mat);
      }
      return mat;
    }

    function getTierHighlightMat(hex: string): THREE.MeshStandardMaterial {
      let mat = highlightMatCache.get(hex);
      if (!mat) {
        mat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(hex),
          roughness: 0.45,
          metalness: 0.05,
        });
        highlightMatCache.set(hex, mat);
        disposableMaterials.push(mat);
      }
      return mat;
    }

    // Build Tiers Top (0) to Bottom (N-1)
    // Real GreenStalk tiers are staggered 30° (PI/6) on alternating levels so plants have room to grow
    tower.tiers.forEach((tier, tIdx) => {
      const tierY = yTop - tIdx * tierHeight - tierHeight / 2;
      const tierOffsetAngle = (tIdx % 2) * (Math.PI / 6);
      const tierGroup = new THREE.Group();
      tierGroup.position.y = tierY;
      tierGroup.rotation.y = tierOffsetAngle;
      towerGroup.add(tierGroup);

      const tierColor = resolveTierColor(tier, color);
      const tierMainMat = getTierMainMat(tierColor.hex);
      const tierHighlightMat = getTierHighlightMat(tierColor.highlightHex);

      // Hexagonal GreenStalk tier body
      const body = new THREE.Mesh(tierBodyGeo, tierMainMat);
      body.userData = { tierIndex: tIdx };
      tierGroup.add(body);
      interactiveMeshes.push(body);

      const rim = new THREE.Mesh(rimGeo, tierHighlightMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = (tierHeight - 0.06) / 2;
      tierGroup.add(rim);

      // Active tier ring indicator
      const activeRing = new THREE.Mesh(activeRingGeo, activeRingMat);
      activeRing.rotation.x = Math.PI / 2;
      activeRing.position.y = -0.04;
      activeRing.visible = tIdx === activeTierRef.current;
      tierGroup.add(activeRing);
      tierRingsRef.current.push(activeRing);

      // 6 Radial Pockets
      tier.pockets.forEach((pocket, pIdx) => {
        const angle = (pIdx * Math.PI * 2) / 6;
        const radius = 0.96;
        const px = Math.sin(angle) * radius;
        const pz = Math.cos(angle) * radius;

        const pocketGroup = new THREE.Group();
        pocketGroup.position.set(px, -0.04, pz);
        pocketGroup.rotation.y = angle;
        tierGroup.add(pocketGroup);

        const pocketMesh = new THREE.Mesh(pocketBodyGeo, tierHighlightMat);
        pocketMesh.rotation.x = 0.22;
        pocketMesh.userData = { tierIndex: tIdx, pocketIndex: pIdx };
        pocketGroup.add(pocketMesh);
        interactiveMeshes.push(pocketMesh);

        const soilMesh = new THREE.Mesh(soilGeo, soilMat);
        soilMesh.position.set(0, 0.24, 0.06);
        soilMesh.rotation.x = -Math.PI / 2 + 0.22;
        soilMesh.userData = { tierIndex: tIdx, pocketIndex: pIdx };
        pocketGroup.add(soilMesh);
        interactiveMeshes.push(soilMesh);

        const plant = getPlantById(pocket.plantId);
        const plantName = getPocketDisplayName(pocket);
        const plantEmoji = pocket.customEmoji || plant?.emoji;

        if (plantName) {
          // Small 3D leaf tuft emerging from soil
          const tuft = new THREE.Mesh(leafGeo, foliageMat);
          tuft.position.set(0, 0.34, 0.08);
          tuft.rotation.x = 0.25;
          pocketGroup.add(tuft);

          // Crisp plant image sprite
          const spriteTex = getPlantSpriteTexture(
            pocket.plantId || plantName,
            plantName,
            plantEmoji || '🌱',
            plant?.category || 'custom'
          );
          const spriteMat = new THREE.SpriteMaterial({
            map: spriteTex,
            transparent: true,
            depthTest: true,
          });
          disposableMaterials.push(spriteMat);

          const sprite = new THREE.Sprite(spriteMat);
          sprite.position.set(0, 0.56, 0.24);
          sprite.scale.set(0.68, 0.68, 1);
          sprite.userData = { tierIndex: tIdx, pocketIndex: pIdx };
          pocketGroup.add(sprite);
          interactiveMeshes.push(sprite);
        }
      });
    });

    // Mover Base at bottom
    const baseY = -yTop - 0.16;
    const basePlateGeo = new THREE.CylinderGeometry(1.12, 1.15, 0.16, 18);
    disposableGeometries.push(basePlateGeo);
    const basePlate = new THREE.Mesh(basePlateGeo, baseMat);
    basePlate.position.y = baseY;
    towerGroup.add(basePlate);

    // Pointer drag-to-spin & tap-to-select
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let movedDist = 0;

    const canvas = renderer.domElement;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      movedDist = 0;
      velocityRef.current = 0;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - startY;
      movedDist = Math.max(movedDist, Math.hypot(e.clientX - startX, dy));
      lastX = e.clientX;

      const deltaRot = dx * 0.011;
      rotationRef.current += deltaRot;
      velocityRef.current = deltaRot;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }

      // If it was a tap/click (not a spin drag), raycast to select tier or pocket
      if (movedDist < 7) {
        const rect = canvas.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes, false);
        if (hits.length > 0) {
          const data = hits[0].object.userData;
          if (typeof data.tierIndex === 'number') {
            onSelectTierRef.current(data.tierIndex);
            if (typeof data.pocketIndex === 'number') {
              onSelectPocketRef.current(data.tierIndex, data.pocketIndex);
            }
          }
        }
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    // ResizeObserver for responsive container sizing
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isDragging) {
        if (Math.abs(velocityRef.current) > 0.0005) {
          rotationRef.current += velocityRef.current;
          velocityRef.current *= 0.93;
        } else if (autoSpinRef.current) {
          rotationRef.current += 0.006;
        }
      }
      towerGroup.rotation.y = rotationRef.current;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, [tower, color.hex, color.shadeHex, color.highlightHex]);

  return (
    <div className="tower-3d-wrap">
      <div
        ref={mountRef}
        className="tower-3d-canvas"
        role="img"
        aria-label={`Interactive 3D ${tower.name} in ${color.name}. Drag to spin, tap a pocket to plant.`}
      />

      <div className="tower-3d-controls">
        <button
          type="button"
          className="tower-3d-btn"
          aria-label="Spin tower left"
          onClick={() => {
            velocityRef.current = -0.07;
          }}
        >
          <RotateCcw size={16} />
        </button>
        <button
          type="button"
          className="tower-3d-btn"
          aria-pressed={autoSpin}
          aria-label={autoSpin ? 'Pause auto-spin' : 'Auto-spin tower'}
          onClick={() => setAutoSpin((s) => !s)}
        >
          {autoSpin ? <Pause size={15} /> : <Play size={15} />}
          <span>{autoSpin ? 'Spinning' : 'Spin'}</span>
        </button>
        <button
          type="button"
          className="tower-3d-btn"
          aria-label="Spin tower right"
          onClick={() => {
            velocityRef.current = 0.07;
          }}
        >
          <RotateCw size={16} />
        </button>
      </div>

      <span className="stack-hint">Drag to spin 360° · Tap any pocket to plant</span>
    </div>
  );
};
