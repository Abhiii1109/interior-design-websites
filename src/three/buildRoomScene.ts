import * as THREE from 'three';
import {
  createContactShadowTexture,
  createFloorTexture,
  createPlasterTexture,
  createSkyGradientTexture,
  createWoodGrainTexture,
} from './proceduralTextures';
import { MOOD_LIGHTING, type LightingMood, type RoomSpatialPreset } from './spatialPresets';

export interface BuiltRoomScene {
  scene: THREE.Scene;
  shellCutawayMeshes: THREE.Object3D[];
  applyMood: (mood: LightingMood, renderer: THREE.WebGLRenderer) => void;
  setDollhouseCutaway: (active: boolean) => void;
  dispose: () => void;
}

function addContactShadow(
  parent: THREE.Object3D,
  tex: THREE.Texture,
  x: number,
  z: number,
  sx: number,
  sz: number,
  opacity = 0.42
) {
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, 0.012, z);
  parent.add(mesh);
}

function buildCeramicVessel(material: THREE.Material, scale = 1): THREE.Mesh {
  const pts = [
    new THREE.Vector2(0.01, 0),
    new THREE.Vector2(0.11, 0.02),
    new THREE.Vector2(0.17, 0.16),
    new THREE.Vector2(0.14, 0.34),
    new THREE.Vector2(0.06, 0.46),
    new THREE.Vector2(0.075, 0.54),
    new THREE.Vector2(0.04, 0.54),
  ];
  const geo = new THREE.LatheGeometry(pts, 28);
  const mesh = new THREE.Mesh(geo, material);
  mesh.scale.setScalar(scale);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function buildMinimalChair(woodMat: THREE.Material, cushionMat: THREE.Material): THREE.Group {
  const chair = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.045, 0.46), cushionMat);
  seat.position.y = 0.45;
  seat.castShadow = true;
  chair.add(seat);

  const legGeo = new THREE.CylinderGeometry(0.02, 0.015, 0.45, 10);
  for (const [lx, lz] of [
    [-0.19, -0.18],
    [0.19, -0.18],
    [-0.19, 0.18],
    [0.19, 0.18],
  ]) {
    const leg = new THREE.Mesh(legGeo, woodMat);
    leg.position.set(lx, 0.225, lz);
    leg.castShadow = true;
    chair.add(leg);
  }
  const backPostGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.36, 10);
  for (const lx of [-0.19, 0.19]) {
    const post = new THREE.Mesh(backPostGeo, woodMat);
    post.position.set(lx, 0.62, -0.19);
    post.castShadow = true;
    chair.add(post);
  }
  const backRest = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.032), woodMat);
  backRest.position.set(0, 0.74, -0.2);
  backRest.castShadow = true;
  chair.add(backRest);
  return chair;
}

function buildCurvedSofa(fabricMat: THREE.Material, plinthMat: THREE.Material): THREE.Group {
  const sofa = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.11, 0.96), plinthMat);
  base.position.y = 0.055;
  base.castShadow = true;
  base.receiveShadow = true;
  sofa.add(base);

  const seatShape = new THREE.Shape();
  seatShape.moveTo(-1.38, -0.42);
  seatShape.quadraticCurveTo(0, -0.62, 1.38, -0.42);
  seatShape.lineTo(1.38, 0.42);
  seatShape.quadraticCurveTo(0, 0.25, -1.38, 0.42);
  seatShape.closePath();

  const seatGeo = new THREE.ExtrudeGeometry(seatShape, {
    depth: 0.32,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  const seat = new THREE.Mesh(seatGeo, fabricMat);
  seat.rotation.x = -Math.PI / 2;
  seat.position.y = 0.12;
  seat.castShadow = true;
  seat.receiveShadow = true;
  sofa.add(seat);

  const backShape = new THREE.Shape();
  backShape.moveTo(-1.38, -0.46);
  backShape.quadraticCurveTo(0, -0.64, 1.38, -0.46);
  backShape.lineTo(1.26, -0.2);
  backShape.quadraticCurveTo(0, -0.36, -1.26, -0.2);
  backShape.closePath();
  const backGeo = new THREE.ExtrudeGeometry(backShape, {
    depth: 0.42,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  const back = new THREE.Mesh(backGeo, fabricMat);
  back.rotation.x = -Math.PI / 2;
  back.position.y = 0.42;
  back.castShadow = true;
  sofa.add(back);

  return sofa;
}

function buildExteriorLandscape(group: THREE.Object3D, isCoastal: boolean) {
  // Distant quiet terrain or sea horizon so window apertures never show empty void
  const planeMat = new THREE.MeshStandardMaterial({
    color: isCoastal ? '#2A3F47' : '#3C423B',
    roughness: isCoastal ? 0.22 : 0.92,
    metalness: isCoastal ? 0.2 : 0.0,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 50), planeMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -0.15, -24);
  group.add(ground);

  if (!isCoastal) {
    // Low misty ridge silhouettes in background
    const hillMat = new THREE.MeshStandardMaterial({
      color: '#2F3632',
      roughness: 0.95,
      metalness: 0,
    });
    for (let i = 0; i < 6; i++) {
      const hill = new THREE.Mesh(
        new THREE.ConeGeometry(7 + (i % 3) * 3.2, 4.5 + (i % 2) * 2.5, 16),
        hillMat
      );
      hill.position.set(-18 + i * 7.2, 1.4, -22 - (i % 2) * 5);
      hill.scale.set(1.5, 0.85, 0.7);
      group.add(hill);
    }
  }
}

export function buildRoomScene(
  preset: RoomSpatialPreset,
  maxAnisotropy: number,
  isSoftwareGl: boolean
): BuiltRoomScene {
  const scene = new THREE.Scene();
  const { width: W, height: H, depth: D } = preset.dimensions;
  const hw = W / 2;
  const hd = D / 2;

  const shellCutawayMeshes: THREE.Object3D[] = [];
  const textures: THREE.Texture[] = [];

  // Sky dome
  let skyTex = createSkyGradientTexture('#7B9BB2', '#DFDBD2');
  textures.push(skyTex);
  const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(48, 24, 16), skyMat);
  scene.add(skyDome);

  scene.background = new THREE.Color('#16181A');
  scene.fog = new THREE.FogExp2('#16181A', 0.016);

  // Exterior horizon outside aperture
  buildExteriorLandscape(scene, preset.id === 'naoshima-retreat');

  // Shared procedural textures
  const wallTex = createPlasterTexture(preset.palette.wall, maxAnisotropy);
  const floorTex = createFloorTexture(preset.floorStyle, preset.palette.floor, maxAnisotropy);
  const woodTex = createWoodGrainTexture(preset.palette.secondary, maxAnisotropy);
  const shadowTex = createContactShadowTexture();
  textures.push(wallTex, floorTex, woodTex, shadowTex);

  // Core PBR Materials with varied roughness/metalness between adjacent surfaces
  const wallMat = new THREE.MeshStandardMaterial({
    map: wallTex,
    roughness: 0.92,
    metalness: 0.0,
  });
  const ceilingMat = new THREE.MeshStandardMaterial({
    color: preset.palette.ceiling,
    roughness: 0.9,
    metalness: 0.0,
  });
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: preset.floorStyle === 'terrazzo' ? 0.34 : 0.62,
    metalness: preset.floorStyle === 'basalt' ? 0.06 : 0.0,
  });
  const primaryMat = new THREE.MeshStandardMaterial({
    color: preset.palette.primary,
    roughness: 0.56,
    metalness: 0.0,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    map: woodTex,
    roughness: 0.72,
    metalness: 0.02,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: preset.palette.accent,
    roughness: 0.48,
    metalness: 0.08,
  });
  const metalMat = new THREE.MeshPhysicalMaterial({
    color: preset.palette.metal,
    roughness: 0.24,
    metalness: 0.92,
    clearcoat: 0.25,
    envMapIntensity: 1.4,
  });
  const coveMat = new THREE.MeshStandardMaterial({
    color: '#FFF2DC',
    emissive: new THREE.Color('#FFBA7A'),
    emissiveIntensity: 1.5,
    roughness: 0.3,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#DCE7EC',
    roughness: 0.06,
    metalness: 0.0,
    transparent: true,
    opacity: isSoftwareGl ? 0.14 : 0.18,
    depthWrite: false,
  });

  // Floor slab (grounded top at y = 0) + dark architectural footing plinth for Dollhouse depth
  const floor = new THREE.Mesh(new THREE.BoxGeometry(W + 0.48, 0.22, D + 0.48), floorMat);
  floor.position.y = -0.11;
  floor.receiveShadow = true;
  scene.add(floor);

  const plinthMat = new THREE.MeshStandardMaterial({ color: '#141516', roughness: 0.85 });
  const footing = new THREE.Mesh(new THREE.BoxGeometry(W + 0.62, 0.26, D + 0.62), plinthMat);
  footing.position.y = -0.35;
  scene.add(footing);

  // Subtle recessed baseboard shadow gap strips on walls
  const baseboardMat = new THREE.MeshStandardMaterial({ color: '#1B1C1B', roughness: 0.9 });

  // Left Wall (-X)
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, H, D), wallMat);
  leftWall.position.set(-hw - 0.12, H / 2, 0);
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  // Right Wall (+X)
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.24, H, D), wallMat);
  rightWall.position.set(hw + 0.12, H / 2, 0);
  rightWall.receiveShadow = true;
  scene.add(rightWall);

  // Front Wall (+Z) — hidden during Dollhouse 3D cutaway
  const frontWall = new THREE.Mesh(new THREE.BoxGeometry(W + 0.48, H, 0.24), wallMat);
  frontWall.position.set(0, H / 2, hd + 0.12);
  frontWall.receiveShadow = true;
  scene.add(frontWall);
  shellCutawayMeshes.push(frontWall);

  // Back Wall (-Z) with panoramic architectural window aperture
  const winW = W * 0.68;
  const winH = H * 0.72;
  const winBottom = 0.42;
  const sideW = (W - winW) / 2;

  const backLeft = new THREE.Mesh(new THREE.BoxGeometry(sideW, H, 0.28), wallMat);
  backLeft.position.set(-hw + sideW / 2, H / 2, -hd - 0.14);
  backLeft.receiveShadow = true;
  scene.add(backLeft);

  const backRight = new THREE.Mesh(new THREE.BoxGeometry(sideW, H, 0.28), wallMat);
  backRight.position.set(hw - sideW / 2, H / 2, -hd - 0.14);
  backRight.receiveShadow = true;
  scene.add(backRight);

  const backHeader = new THREE.Mesh(
    new THREE.BoxGeometry(winW, H - (winBottom + winH), 0.28),
    wallMat
  );
  backHeader.position.set(0, winBottom + winH + (H - (winBottom + winH)) / 2, -hd - 0.14);
  scene.add(backHeader);

  const backSill = new THREE.Mesh(new THREE.BoxGeometry(winW, winBottom, 0.34), primaryMat);
  backSill.position.set(0, winBottom / 2, -hd - 0.12);
  backSill.receiveShadow = true;
  scene.add(backSill);

  // Window bronze/black steel mullions
  const mullionCount = 4;
  for (let i = 0; i <= mullionCount; i++) {
    const mx = -winW / 2 + (winW / mullionCount) * i;
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.065, winH, 0.12), metalMat);
    mullion.position.set(mx, winBottom + winH / 2, -hd - 0.1);
    mullion.castShadow = true;
    scene.add(mullion);
  }
  const transom = new THREE.Mesh(new THREE.BoxGeometry(winW, 0.055, 0.12), metalMat);
  transom.position.set(0, winBottom + winH * 0.68, -hd - 0.1);
  scene.add(transom);

  const windowGlass = new THREE.Mesh(new THREE.PlaneGeometry(winW, winH), glassMat);
  windowGlass.position.set(0, winBottom + winH / 2, -hd - 0.1);
  windowGlass.renderOrder = 2;
  scene.add(windowGlass);

  // Recessed baseboards
  for (const [bx, bz, bw, bd] of [
    [-hw + 0.02, 0, 0.04, D],
    [hw - 0.02, 0, 0.04, D],
  ]) {
    const bb = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.08, bd), baseboardMat);
    bb.position.set(bx, 0.04, bz);
    scene.add(bb);
  }

  // Ceiling slab + linear cove lighting (cutaway in dollhouse mode)
  const ceiling = new THREE.Mesh(new THREE.BoxGeometry(W + 0.48, 0.2, D + 0.48), ceilingMat);
  ceiling.position.y = H + 0.1;
  scene.add(ceiling);
  shellCutawayMeshes.push(ceiling);

  const coveLeft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, D * 0.84), coveMat);
  coveLeft.position.set(-hw + 0.35, H - 0.08, 0);
  scene.add(coveLeft);
  shellCutawayMeshes.push(coveLeft);

  const coveRight = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.05, D * 0.84), coveMat);
  coveRight.position.set(hw - 0.35, H - 0.08, 0);
  scene.add(coveRight);
  shellCutawayMeshes.push(coveRight);

  // =========================================================
  // PROJECT-SPECIFIC BESPOKE ARCHITECTURAL COMPOSITIONS
  // =========================================================
  if (preset.id === 'kyoto-penthouse') {
    // Instanced slatted white oak ceiling fins
    const slatCount = 26;
    const slatGeo = new THREE.BoxGeometry(0.075, 0.14, D - 0.5);
    const slatMat = new THREE.MeshStandardMaterial({
      color: preset.palette.ceiling,
      roughness: 0.72,
    });
    const slats = new THREE.InstancedMesh(slatGeo, slatMat, slatCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < slatCount; i++) {
      const sx = -hw + 0.42 + (i / (slatCount - 1)) * (W - 0.84);
      dummy.position.set(sx, H - 0.08, 0);
      dummy.updateMatrix();
      slats.setMatrixAt(i, dummy.matrix);
    }
    slats.computeBoundingSphere();
    scene.add(slats);
    shellCutawayMeshes.push(slats);

    // Monolithic Roman travertine dining table + twin sculptural plinths
    const tableGroup = new THREE.Group();
    tableGroup.position.set(1.5, 0, -0.2);
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.11, 1.08), primaryMat);
    top.position.y = 0.74;
    top.castShadow = true;
    top.receiveShadow = true;
    tableGroup.add(top);
    for (const px of [-0.88, 0.88]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.69, 0.72), primaryMat);
      leg.position.set(px, 0.345, 0);
      leg.castShadow = true;
      leg.receiveShadow = true;
      tableGroup.add(leg);
    }
    const vessel = buildCeramicVessel(accentMat, 0.82);
    vessel.position.set(0.18, 0.795, 0);
    tableGroup.add(vessel);
    scene.add(tableGroup);
    addContactShadow(scene, shadowTex, 1.5, -0.2, 3.3, 1.7);

    // Minimalist dining chairs around table
    const chairOffsets: [number, number, number][] = [
      [0.75, -1.05, 0],
      [2.25, -1.05, 0],
      [0.75, 0.65, Math.PI],
      [2.25, 0.65, Math.PI],
    ];
    for (const [cx, cz, rot] of chairOffsets) {
      const c = buildMinimalChair(woodMat, primaryMat);
      c.position.set(cx, 0, cz);
      c.rotation.y = rot;
      scene.add(c);
    }

    // Curved bouclé lounge sofa + low oak coffee table
    const sofa = buildCurvedSofa(primaryMat, woodMat);
    sofa.position.set(-1.35, 0, -1.35);
    sofa.rotation.y = 0.25;
    scene.add(sofa);
    addContactShadow(scene, shadowTex, -1.35, -1.35, 3.2, 1.5);

    const lowTable = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.28, 0.72), woodMat);
    lowTable.position.set(-1.1, 0.14, -0.15);
    lowTable.rotation.y = 0.25;
    lowTable.castShadow = true;
    scene.add(lowTable);

    // Tall linen drapes flanking panoramic window + framed architectural artwork on right wall
    const drapeMat = new THREE.MeshStandardMaterial({ color: '#9C9488', roughness: 0.96 });
    for (const dx of [-winW / 2 - 0.15, winW / 2 + 0.15]) {
      for (let f = 0; f < 3; f++) {
        const fold = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.13, H - 0.18, 12),
          drapeMat
        );
        fold.position.set(dx + (f - 1) * 0.16, (H - 0.18) / 2, -hd + 0.18);
        fold.scale.set(0.85, 1, 0.65);
        scene.add(fold);
      }
    }

    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.55, 1.95), accentMat);
    frame.position.set(hw - 0.04, 1.72, -0.2);
    scene.add(frame);
    const artCanvas = document.createElement('canvas');
    artCanvas.width = 256;
    artCanvas.height = 192;
    const actx = artCanvas.getContext('2d')!;
    actx.fillStyle = '#302F2B';
    actx.fillRect(0, 0, 256, 192);
    actx.fillStyle = '#D6CEBF';
    actx.fillRect(26, 22, 204, 148);
    actx.fillStyle = '#8F877A';
    actx.beginPath();
    actx.arc(106, 98, 52, 0, Math.PI * 2);
    actx.fill();
    actx.fillStyle = '#202423';
    actx.fillRect(118, 46, 78, 102);
    const artTex = new THREE.CanvasTexture(artCanvas);
    artTex.colorSpace = THREE.SRGBColorSpace;
    textures.push(artTex);
    const canvasArt = new THREE.Mesh(
      new THREE.BoxGeometry(0.07, 1.4, 1.8),
      new THREE.MeshStandardMaterial({ map: artTex, roughness: 0.9 })
    );
    canvasArt.position.set(hw - 0.045, 1.72, -0.2);
    scene.add(canvasArt);
  } else if (preset.id === 'oslo-hotel-lobby') {
    // Bulletproof single-contour vaulted plaster arches (open center, zero holes!)
    const archGroup = new THREE.Group();
    const archPositions = [-2.5, -0.2, 2.0];
    const spanHalf = hw - 1.1;
    const springY = 1.65;
    const archTopY = H - 0.42;
    for (const az of archPositions) {
      const shape = new THREE.Shape();
      shape.moveTo(-hw, 0);
      shape.lineTo(-spanHalf, 0);
      shape.lineTo(-spanHalf, springY);
      shape.quadraticCurveTo(-spanHalf * 0.45, archTopY, 0, archTopY);
      shape.quadraticCurveTo(spanHalf * 0.45, archTopY, spanHalf, springY);
      shape.lineTo(spanHalf, 0);
      shape.lineTo(hw, 0);
      shape.lineTo(hw, H);
      shape.lineTo(-hw, H);
      shape.closePath();

      const archGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.34,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.03,
        bevelSegments: 2,
      });
      const arch = new THREE.Mesh(archGeo, wallMat);
      arch.position.set(0, 0, az);
      arch.castShadow = true;
      arch.receiveShadow = true;
      archGroup.add(arch);
    }
    scene.add(archGroup);
    shellCutawayMeshes.push(archGroup.children[2]);

    // Deep mineral emerald mohair curved banquette
    const sofa = buildCurvedSofa(primaryMat, accentMat);
    sofa.position.set(-2.1, 0, -1.0);
    sofa.rotation.y = 0.55;
    scene.add(sofa);
    addContactShadow(scene, shadowTex, -2.1, -1.0, 3.2, 1.5, 0.5);

    // Fluted basalt reception monolith + brass top reveal
    const desk = new THREE.Group();
    desk.position.set(2.4, 0, -1.5);
    const deskBody = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.02, 0.88), woodMat);
    deskBody.position.y = 0.51;
    deskBody.castShadow = true;
    deskBody.receiveShadow = true;
    desk.add(deskBody);
    const deskCap = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.055, 0.94), metalMat);
    deskCap.position.y = 1.045;
    desk.add(deskCap);
    scene.add(desk);
    addContactShadow(scene, shadowTex, 2.4, -1.5, 3.2, 1.5, 0.52);

    // Suspended brass ring luminaire
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.032, 12, 48), metalMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, H - 1.1, -0.5);
    scene.add(ring);
    shellCutawayMeshes.push(ring);
  } else if (preset.id === 'milan-gallery') {
    // Staggered split-face travertine sculpture plinths with dark ceramic vessels
    const plinthSpecs: [number, number, number, number, number][] = [
      [-1.7, -1.2, 0.68, 1.12, 0.95],
      [-2.3, -2.4, 0.62, 1.38, 1.1],
      [-0.85, -2.1, 0.58, 0.86, 0.78],
    ];
    for (const [px, pz, pw, ph, vScale] of plinthSpecs) {
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(pw, ph, pw), primaryMat);
      plinth.position.set(px, ph / 2, pz);
      plinth.castShadow = true;
      plinth.receiveShadow = true;
      scene.add(plinth);
      const vessel = buildCeramicVessel(accentMat, vScale);
      vessel.position.set(px, ph, pz);
      scene.add(vessel);
      addContactShadow(scene, shadowTex, px, pz, pw + 0.5, pw + 0.5);
    }

    // Cantilevered four-meter European oak bench along right limewash wall
    const bench = new THREE.Group();
    bench.position.set(hw - 0.55, 0, -1.4);
    const benchTop = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 4.2), woodMat);
    benchTop.position.y = 0.48;
    benchTop.castShadow = true;
    bench.add(benchTop);
    for (const bz of [-1.2, 1.2]) {
      const support = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.41, 0.22), accentMat);
      support.position.set(0.15, 0.205, bz);
      bench.add(support);
    }
    scene.add(bench);
    addContactShadow(scene, shadowTex, hw - 0.6, -1.4, 1.1, 4.7);
  } else if (preset.id === 'zurich-residence') {
    // Monolithic Alpine grey marble kitchen island
    const island = new THREE.Group();
    island.position.set(0.4, 0, -0.2);
    const block = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.92, 1.18), primaryMat);
    block.position.y = 0.46;
    block.castShadow = true;
    block.receiveShadow = true;
    island.add(block);
    const faucetStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.34, 12), metalMat);
    faucetStem.position.set(-0.6, 1.09, -0.18);
    island.add(faucetStem);
    const faucetSpout = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.22), metalMat);
    faucetSpout.position.set(-0.6, 1.25, -0.07);
    island.add(faucetSpout);
    scene.add(island);
    addContactShadow(scene, shadowTex, 0.4, -0.2, 4.1, 1.8, 0.5);

    // Suspended unlacquered brass luminaire bar above island
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 2.8, 16), metalMat);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0.4, 2.15, -0.2);
    bar.castShadow = true;
    scene.add(bar);
    for (const rx of [-0.6, 1.4]) {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, H - 2.15, 8), metalMat);
      rod.position.set(rx, 2.15 + (H - 2.15) / 2, -0.2);
      scene.add(rod);
    }

    // Floor-to-ceiling matte charcoal oak cabinetry wall on +X
    const cabCount = 6;
    const cabD = (D - 1.2) / cabCount;
    for (let i = 0; i < cabCount; i++) {
      const cab = new THREE.Mesh(
        new THREE.BoxGeometry(0.64, H - 0.14, cabD - 0.035),
        woodMat
      );
      cab.position.set(hw - 0.34, (H - 0.14) / 2, -hd + 0.6 + cabD * (i + 0.5));
      cab.castShadow = true;
      cab.receiveShadow = true;
      scene.add(cab);
    }
  } else if (preset.id === 'bredgade-house') {
    // Douglas fir archive shelving bays + instanced monochrome/linen architectural volumes
    const shelfGroup = new THREE.Group();
    const bayLevels = 6;
    for (const side of [-1, 1]) {
      const sx = side * (hw - 0.28);
      for (let l = 0; l < bayLevels; l++) {
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, D - 1.4), primaryMat);
        shelf.position.set(sx, 0.35 + l * 0.52, -0.2);
        shelf.receiveShadow = true;
        shelfGroup.add(shelf);
      }
      for (let v = 0; v < 5; v++) {
        const upright = new THREE.Mesh(new THREE.BoxGeometry(0.42, H - 0.3, 0.045), primaryMat);
        upright.position.set(sx, (H - 0.3) / 2, -hd + 0.8 + v * 1.9);
        shelfGroup.add(upright);
      }
    }
    scene.add(shelfGroup);

    // Instanced books (48 books)
    const bookCount = 48;
    const bookGeo = new THREE.BoxGeometry(0.24, 0.32, 0.08);
    const bookMat = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0.0 });
    const books = new THREE.InstancedMesh(bookGeo, bookMat, bookCount);
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const bookColors = ['#D6D0C5', '#4D514C', '#8C7A65', '#2E2B27', '#C4B7A3'];
    for (let i = 0; i < bookCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const lvl = Math.floor(i / 8) % 5;
      const posAlong = -2.8 + ((i * 0.67) % 5.6);
      const scaleY = 0.82 + ((i * 19) % 10) * 0.032;
      dummy.position.set(side * (hw - 0.28), 0.37 + lvl * 0.52 + 0.16 * scaleY, posAlong);
      dummy.scale.set(1, scaleY, 0.8 + ((i * 7) % 5) * 0.14);
      dummy.updateMatrix();
      books.setMatrixAt(i, dummy.matrix);
      color.set(bookColors[i % bookColors.length]);
      books.setColorAt(i, color);
    }
    books.computeBoundingSphere();
    scene.add(books);

    // Communal reading table + chairs + brass task lamps
    const table = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 4.2), woodMat);
    table.position.set(0.1, 0.74, -0.3);
    table.castShadow = true;
    table.receiveShadow = true;
    scene.add(table);
    for (const tz of [-1.8, 1.2]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.14), accentMat);
      leg.position.set(0.1, 0.35, tz);
      scene.add(leg);
    }
    for (const lz of [-1.1, 0.5]) {
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.22, 0.16, 16), metalMat);
      shade.position.set(0.1, 1.18, lz);
      scene.add(shade);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.42, 8), metalMat);
      stem.position.set(0.1, 0.96, lz);
      scene.add(stem);
    }
    addContactShadow(scene, shadowTex, 0.1, -0.3, 2.2, 4.8);
  } else if (preset.id === 'naoshima-retreat') {
    // Sunken thermal Aji granite soaking basin rim + reflective mineral water plane
    const basinOuter = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.32, 3.2), accentMat);
    basinOuter.position.set(0.8, 0.16, -1.2);
    basinOuter.receiveShadow = true;
    scene.add(basinOuter);

    const waterMat = new THREE.MeshPhysicalMaterial({
      color: '#1F3A3D',
      roughness: 0.08,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    const water = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.6), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.set(0.8, 0.33, -1.2);
    scene.add(water);

    // Kiso Valley hinoki cypress slatted deck boardwalk
    const deckCount = 12;
    const deckGeo = new THREE.BoxGeometry(0.18, 0.09, D - 1.2);
    const deck = new THREE.InstancedMesh(deckGeo, primaryMat, deckCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < deckCount; i++) {
      dummy.position.set(-hw + 0.55 + i * 0.22, 0.045, 0);
      dummy.updateMatrix();
      deck.setMatrixAt(i, dummy.matrix);
    }
    deck.computeBoundingSphere();
    scene.add(deck);

    // Low stone bench
    const stoneBench = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.42, 0.52), primaryMat);
    stoneBench.position.set(3.2, 0.21, 0.8);
    stoneBench.castShadow = true;
    scene.add(stoneBench);
  }

  // =========================================================
  // BALANCED WARM/COOL STUDIO LIGHTING RIG (<= 1 shadow caster)
  // =========================================================
  const hemi = new THREE.HemisphereLight('#DCE6ED', '#6B6258', 1.0);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight('#FFF5E4', 2.8);
  sun.position.set(6.5, 9.2, -5.5);
  sun.castShadow = !isSoftwareGl;
  if (!isSoftwareGl) {
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 28;
    const d = 9;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.02;
  }
  scene.add(sun);

  const covePointA = new THREE.PointLight('#FFBA7A', 1.2, 12, 1.8);
  covePointA.position.set(-hw + 1.0, H - 0.6, -1.0);
  scene.add(covePointA);

  const covePointB = new THREE.PointLight('#FFBA7A', 1.2, 12, 1.8);
  covePointB.position.set(hw - 1.0, H - 0.6, 0.5);
  scene.add(covePointB);

  const applyMood = (mood: LightingMood, renderer: THREE.WebGLRenderer) => {
    const m = MOOD_LIGHTING[mood];
    const nextSky = createSkyGradientTexture(m.skyTop, m.skyHorizon);
    const oldMap = skyMat.map;
    skyMat.map = nextSky;
    skyMat.needsUpdate = true;
    oldMap?.dispose();

    scene.background = new THREE.Color(m.fogColor);
    scene.fog = new THREE.FogExp2(m.fogColor, m.fogDensity);
    scene.environmentIntensity = m.envIntensity;
    sun.color.set(m.sunColor);
    sun.intensity = m.sunIntensity;
    sun.position.set(m.sunPosition[0], m.sunPosition[1], m.sunPosition[2]);
    hemi.color.set(m.hemiSky);
    hemi.groundColor.set(m.hemiGround);
    hemi.intensity = m.hemiIntensity;
    coveMat.emissive.set(m.coveColor);
    coveMat.emissiveIntensity = mood === 'nocturne' ? 3.2 : mood === 'dawn' ? 1.8 : 0.75;
    covePointA.color.set(m.coveColor);
    covePointB.color.set(m.coveColor);
    covePointA.intensity = m.coveIntensity;
    covePointB.intensity = m.coveIntensity;
    renderer.toneMappingExposure = m.exposure;
  };

  const setDollhouseCutaway = (active: boolean) => {
    for (const obj of shellCutawayMeshes) {
      obj.visible = !active;
    }
  };

  const dispose = () => {
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((mat) => mat.dispose());
      }
    });
    skyMat.map?.dispose();
    textures.forEach((t) => t.dispose());
  };

  return { scene, shellCutawayMeshes, applyMood, setDollhouseCutaway, dispose };
}
