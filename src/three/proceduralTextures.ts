import * as THREE from 'three';

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

function finalizeColorTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(8, maxAnisotropy);
  tex.needsUpdate = true;
  return tex;
}

export function createPlasterTexture(baseHex: string, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const rand = createSeededRandom(42);

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Soft limewash trowel clouds
  for (let i = 0; i < 420; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 18 + rand() * 72;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    const bright = rand() > 0.5;
    grad.addColorStop(0, bright ? 'rgba(255,255,255,0.035)' : 'rgba(20,18,16,0.04)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return finalizeColorTexture(canvas, 2, 1.5, maxAnisotropy);
}

export function createFloorTexture(
  style: 'travertine' | 'basalt' | 'terrazzo' | 'oak' | 'concrete',
  baseHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const rand = createSeededRandom(style.charCodeAt(0) * 197 + 13);

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  if (style === 'travertine') {
    // Sedimentary horizontal veining
    for (let y = 0; y < 512; y += 2) {
      const alpha = 0.02 + rand() * 0.055;
      ctx.fillStyle = rand() > 0.45 ? `rgba(110,98,82,${alpha})` : `rgba(255,250,242,${alpha})`;
      ctx.fillRect(0, y, 512, 1 + Math.floor(rand() * 3));
    }
    // Subtle large honed tile joints
    ctx.strokeStyle = 'rgba(70,62,52,0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, 256, 256);
    ctx.strokeRect(256, 0, 256, 256);
    ctx.strokeRect(0, 256, 256, 256);
    ctx.strokeRect(256, 256, 256, 256);
    return finalizeColorTexture(canvas, 4, 3, maxAnisotropy);
  }

  if (style === 'basalt') {
    for (let i = 0; i < 1600; i++) {
      const x = rand() * 512;
      const y = rand() * 512;
      const s = 1 + rand() * 4;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.08)';
      ctx.fillRect(x, y, s, s);
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 2;
    for (let p = 0; p <= 512; p += 128) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(512, p);
      ctx.stroke();
    }
    return finalizeColorTexture(canvas, 4, 3, maxAnisotropy);
  }

  if (style === 'terrazzo') {
    const chips = ['#D6D0C5', '#6E6B64', '#3E3A35', '#928879', '#F0ECE4'];
    for (let i = 0; i < 950; i++) {
      const x = rand() * 512;
      const y = rand() * 512;
      const r = 1.5 + rand() * 6.2;
      ctx.fillStyle = chips[Math.floor(rand() * chips.length)];
      ctx.globalAlpha = 0.55 + rand() * 0.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + r, y + rand() * r);
      ctx.lineTo(x - rand() * r * 0.6, y + r * 0.9);
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    return finalizeColorTexture(canvas, 4, 4, maxAnisotropy);
  }

  if (style === 'oak') {
    const plankCount = 6;
    const plankH = 512 / plankCount;
    for (let p = 0; p < plankCount; p++) {
      const y0 = p * plankH;
      const shade = (rand() - 0.5) * 18;
      ctx.fillStyle = shade > 0 ? `rgba(255,244,225,0.06)` : `rgba(40,28,16,0.07)`;
      ctx.fillRect(0, y0, 512, plankH);
      for (let g = 0; g < 36; g++) {
        ctx.fillStyle = rand() > 0.45 ? 'rgba(65,45,28,0.075)' : 'rgba(255,240,218,0.04)';
        ctx.fillRect(0, y0 + rand() * plankH, 512, 1 + rand() * 2);
      }
      ctx.strokeStyle = 'rgba(42,30,18,0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y0);
      ctx.lineTo(512, y0);
      ctx.stroke();
    }
    return finalizeColorTexture(canvas, 3, 3, maxAnisotropy);
  }

  // Board-formed architectural concrete
  for (let i = 0; i < 650; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 10 + rand() * 44;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.04)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 256, 256);
  ctx.strokeRect(256, 256, 256, 256);
  ctx.fillStyle = 'rgba(25,24,22,0.22)';
  for (const [cx, cy] of [
    [32, 32],
    [224, 32],
    [32, 224],
    [224, 224],
    [288, 288],
    [480, 288],
  ]) {
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  return finalizeColorTexture(canvas, 3, 3, maxAnisotropy);
}

export function createWoodGrainTexture(baseHex: string, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const rand = createSeededRandom(314);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 512);

  for (let i = 0; i < 140; i++) {
    const x = rand() * 256;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,242,222,0.05)' : 'rgba(30,18,10,0.08)';
    ctx.fillRect(x, 0, 1 + rand() * 3, 512);
  }
  return finalizeColorTexture(canvas, 1.5, 1.5, maxAnisotropy);
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
  grad.addColorStop(0, 'rgba(0,0,0,0.48)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.2)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function createSkyGradientTexture(topHex: string, horizonHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, topHex);
  grad.addColorStop(0.55, horizonHex);
  grad.addColorStop(0.75, horizonHex);
  grad.addColorStop(1, '#1A1C1E');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
