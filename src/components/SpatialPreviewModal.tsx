import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Compass,
  Minus,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { buildRoomScene } from '../three/buildRoomScene';
import {
  clampFov,
  clampPitchDeg,
  computeYawPitchToTarget,
  getSpatialPreset,
  MOOD_LIGHTING,
  normalizeYawDeg,
  shortestAngleDeltaDeg,
  type LightingMood,
  type SpatialHotspot,
  type SpatialViewMode,
} from '../three/spatialPresets';

interface SpatialPreviewModalProps {
  open: boolean;
  projectId: string;
  projectLocation: string;
  onClose: () => void;
}

interface ProjectedHotspot {
  id: string;
  label: string;
  x: number;
  y: number;
  visible: boolean;
}

// Module-scope reusable scratch vector (zero GC inside render ticks)
const _projVec = new THREE.Vector3();
const _lookDir = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

export function SpatialPreviewModal({
  open,
  projectId,
  projectLocation,
  onClose,
}: SpatialPreviewModalProps) {
  const preset = getSpatialPreset(projectId);
  const canvasMountRef = useRef<HTMLDivElement>(null);

  const [viewMode, setViewMode] = useState<SpatialViewMode>('inside');
  const [mood, setMood] = useState<LightingMood>('daylight');
  const [dockOpen, setDockOpen] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState<SpatialHotspot | null>(null);
  const [activeBookmarkId, setActiveBookmarkId] = useState<string>(preset.bookmarks[0]?.id ?? '');
  const [headingDeg, setHeadingDeg] = useState<number>(preset.initialCamera.yawDeg);
  const [projectedHotspots, setProjectedHotspots] = useState<ProjectedHotspot[]>([]);
  const [webglError, setWebglError] = useState<string | null>(null);

  // Refs synced cleanly into the WebGL effect without tearing down the canvas
  const viewModeRef = useRef<SpatialViewMode>(viewMode);
  const moodRef = useRef<LightingMood>(mood);
  const controlsApiRef = useRef<{
    applyMood: (nextMood: LightingMood) => void;
    setMode: (nextMode: SpatialViewMode) => void;
    goToLook: (yawDeg: number, pitchDeg: number, fov: number) => void;
    adjustZoom: (deltaFov: number) => void;
    resetView: () => void;
  } | null>(null);

  useEffect(() => {
    viewModeRef.current = viewMode;
  }, [viewMode]);

  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);

  // Reset UI states cleanly when switching projects or reopening
  useEffect(() => {
    if (!open) return;
    setViewMode('inside');
    setMood('daylight');
    setDockOpen(true);
    setActiveHotspot(null);
    setActiveBookmarkId(preset.bookmarks[0]?.id ?? '');
    setHeadingDeg(Math.round(preset.initialCamera.yawDeg));
    setWebglError(null);
  }, [open, projectId, preset.bookmarks, preset.initialCamera.yawDeg]);

  // Escape + H (hide dock) keyboard shortcuts
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key.toLowerCase() === 'h' && !(e.target instanceof HTMLInputElement)) {
        setDockOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  // Main Three.js WebGL lifecycle
  useEffect(() => {
    if (!open) return;
    const mount = canvasMountRef.current;
    if (!mount) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError('WebGL is unavailable in this browser.');
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = MOOD_LIGHTING.daylight.exposure;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(mount.clientWidth || window.innerWidth, mount.clientHeight || window.innerHeight);
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const built = buildRoomScene(preset, maxAnisotropy, isSoftwareGl);

    // Mandatory studio environment reflection map on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    built.scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Reset refs synchronously on open so switching projects never inherits prior Nocturne/Dollhouse mood
    viewModeRef.current = 'inside';
    moodRef.current = 'daylight';
    built.applyMood('daylight', renderer);

    const aspect = (mount.clientWidth || window.innerWidth) / (mount.clientHeight || window.innerHeight);
    const camera = new THREE.PerspectiveCamera(preset.initialCamera.fov, aspect, 0.1, 120);
    camera.position.set(...preset.initialCamera.position);

    if (!isSoftwareGl) {
      renderer.compile(built.scene, camera);
    }

    // OrbitControls only active in Dollhouse 3D cutaway mode
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enabled = false;
    controls.minDistance = 4.5;
    controls.maxDistance = 24;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.target.set(...preset.dollhouseCamera.target);

    // First-person 360° spherical look state
    let yawDeg = preset.initialCamera.yawDeg;
    let pitchDeg = preset.initialCamera.pitchDeg;
    let fov = preset.initialCamera.fov;
    let targetYawDeg = yawDeg;
    let targetPitchDeg = pitchDeg;
    let targetFov = fov;
    let animatingLook = false;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastHeadingEmit = -1;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;

    const updateInsideCamera = () => {
      const yawRad = THREE.MathUtils.degToRad(yawDeg);
      const pitchRad = THREE.MathUtils.degToRad(pitchDeg);
      camera.position.set(...preset.initialCamera.position);
      _lookDir.set(
        Math.sin(yawRad) * Math.cos(pitchRad),
        Math.sin(pitchRad),
        -Math.cos(yawRad) * Math.cos(pitchRad)
      );
      camera.lookAt(
        camera.position.x + _lookDir.x * 5,
        camera.position.y + _lookDir.y * 5,
        camera.position.z + _lookDir.z * 5
      );
      if (Math.abs(camera.fov - fov) > 0.01) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
      }
    };

    const projectHotspots = () => {
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      const next: ProjectedHotspot[] = preset.hotspots.map((hs) => {
        _projVec.set(hs.position[0], hs.position[1], hs.position[2]);
        _projVec.project(camera);
        const inFront = _projVec.z >= -1 && _projVec.z <= 1;
        const x = ((_projVec.x + 1) / 2) * w;
        const y = ((-_projVec.y + 1) / 2) * h;
        const onScreen = inFront && x > 40 && x < w - 40 && y > 60 && y < h - 100;
        return { id: hs.id, label: hs.label, x, y, visible: onScreen };
      });
      setProjectedHotspots(next);
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = window.requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;

        if (viewModeRef.current === 'inside') {
          if (animatingLook) {
            const dy = shortestAngleDeltaDeg(yawDeg, targetYawDeg);
            const dp = targetPitchDeg - pitchDeg;
            const df = targetFov - fov;
            const step = isSoftwareGl ? 1 : 0.14;
            yawDeg = normalizeYawDeg(yawDeg + dy * step);
            pitchDeg = clampPitchDeg(pitchDeg + dp * step);
            fov = clampFov(fov + df * step);
            if (Math.abs(dy) < 0.15 && Math.abs(dp) < 0.15 && Math.abs(df) < 0.15) {
              yawDeg = normalizeYawDeg(targetYawDeg);
              pitchDeg = clampPitchDeg(targetPitchDeg);
              fov = clampFov(targetFov);
              animatingLook = false;
            } else {
              renderDirty = true;
            }
          }
          updateInsideCamera();
          const roundedHeading = Math.round(yawDeg) % 360;
          if (roundedHeading !== lastHeadingEmit) {
            lastHeadingEmit = roundedHeading;
            setHeadingDeg(roundedHeading);
          }
        } else {
          controls.update();
        }

        renderer.render(built.scene, camera);
        projectHotspots();

        const done = () => {
          renderBusy = false;
          if (renderDirty) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    // Controls API exposed to React HUD buttons
    controlsApiRef.current = {
      applyMood: (nextMood) => {
        moodRef.current = nextMood;
        built.applyMood(nextMood, renderer);
        requestRender();
      },
      setMode: (nextMode) => {
        viewModeRef.current = nextMode;
        const isDollhouse = nextMode === 'dollhouse';
        built.setDollhouseCutaway(isDollhouse);
        controls.enabled = isDollhouse;
        animatingLook = false;
        if (isDollhouse) {
          camera.fov = preset.dollhouseCamera.fov;
          camera.updateProjectionMatrix();
          camera.position.set(...preset.dollhouseCamera.position);
          controls.target.set(...preset.dollhouseCamera.target);
          controls.update();
        } else {
          fov = preset.initialCamera.fov;
          targetFov = fov;
          camera.fov = fov;
          camera.updateProjectionMatrix();
          updateInsideCamera();
        }
        requestRender();
      },
      goToLook: (nextYaw, nextPitch, nextFov) => {
        if (viewModeRef.current !== 'inside') {
          controlsApiRef.current?.setMode('inside');
          setViewMode('inside');
        }
        targetYawDeg = normalizeYawDeg(nextYaw);
        targetPitchDeg = clampPitchDeg(nextPitch);
        targetFov = clampFov(nextFov);
        animatingLook = true;
        requestRender();
      },
      adjustZoom: (deltaFov) => {
        if (viewModeRef.current === 'inside') {
          targetFov = clampFov(fov + deltaFov);
          fov = targetFov;
          animatingLook = false;
          requestRender();
        } else {
          const offset = camera.position.clone().sub(controls.target);
          const nextLen = Math.max(4.5, Math.min(24, offset.length() + deltaFov * 0.2));
          offset.setLength(nextLen);
          camera.position.copy(controls.target).add(offset);
          controls.update();
          requestRender();
        }
      },
      resetView: () => {
        if (viewModeRef.current === 'dollhouse') {
          camera.position.set(...preset.dollhouseCamera.position);
          controls.target.set(...preset.dollhouseCamera.target);
          controls.update();
          requestRender();
        } else {
          controlsApiRef.current?.goToLook(
            preset.initialCamera.yawDeg,
            preset.initialCamera.pitchDeg,
            preset.initialCamera.fov
          );
        }
      },
    };

    const handleOrbitChange = () => {
      if (viewModeRef.current === 'dollhouse') requestRender();
    };
    controls.addEventListener('change', handleOrbitChange);

    // Smooth pointer-drag 360° look inside the room
    const canvas = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      if (viewModeRef.current !== 'inside') return;
      dragging = true;
      animatingLook = false;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
      canvas.style.cursor = 'grabbing';
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging || viewModeRef.current !== 'inside') return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const sensitivity = fov / 340;
      yawDeg = normalizeYawDeg(yawDeg - dx * sensitivity);
      pitchDeg = clampPitchDeg(pitchDeg + dy * sensitivity);
      targetYawDeg = yawDeg;
      targetPitchDeg = pitchDeg;
      requestRender();
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
      canvas.style.cursor = 'grab';
    };
    const onWheel = (e: WheelEvent) => {
      if (viewModeRef.current !== 'inside') return;
      e.preventDefault();
      fov = clampFov(fov + Math.sign(e.deltaY) * 3.5);
      targetFov = fov;
      requestRender();
    };
    const onArrowKey = (e: KeyboardEvent) => {
      if (viewModeRef.current !== 'inside') return;
      if (e.key === 'ArrowLeft') {
        yawDeg = normalizeYawDeg(yawDeg - 6);
        targetYawDeg = yawDeg;
        requestRender();
      } else if (e.key === 'ArrowRight') {
        yawDeg = normalizeYawDeg(yawDeg + 6);
        targetYawDeg = yawDeg;
        requestRender();
      } else if (e.key === 'ArrowUp') {
        pitchDeg = clampPitchDeg(pitchDeg + 4);
        targetPitchDeg = pitchDeg;
        requestRender();
      } else if (e.key === 'ArrowDown') {
        pitchDeg = clampPitchDeg(pitchDeg - 4);
        targetPitchDeg = pitchDeg;
        requestRender();
      }
    };

    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onArrowKey);

    const handleResize = () => {
      const w = mount.clientWidth || window.innerWidth;
      const h = mount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', handleResize);

    // Initial frame draw
    updateInsideCamera();
    requestRender();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onArrowKey);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('wheel', onWheel);
      controls.removeEventListener('change', handleOrbitChange);
      controls.dispose();
      envTarget.dispose();
      built.dispose();
      renderer.dispose();
      controlsApiRef.current = null;
    };
  }, [open, preset]);

  if (!open) return null;

  const handleModeChange = (next: SpatialViewMode) => {
    setViewMode(next);
    setActiveHotspot(null);
    controlsApiRef.current?.setMode(next);
  };

  const handleMoodChange = (next: LightingMood) => {
    setMood(next);
    controlsApiRef.current?.applyMood(next);
  };

  const handleBookmarkClick = (bmId: string) => {
    const bm = preset.bookmarks.find((b) => b.id === bmId);
    if (!bm) return;
    setActiveBookmarkId(bm.id);
    setActiveHotspot(null);
    controlsApiRef.current?.goToLook(bm.yawDeg, bm.pitchDeg, bm.fov);
  };

  const handleHotspotClick = (hs: SpatialHotspot) => {
    setActiveHotspot(hs);
    if (viewMode === 'inside') {
      const { yawDeg, pitchDeg } = computeYawPitchToTarget(
        preset.initialCamera.position,
        hs.lookTarget
      );
      controlsApiRef.current?.goToLook(yawDeg, pitchDeg, 50);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex flex-col overflow-hidden bg-[#090A0B] text-[#F7F7F5]"
      role="dialog"
      aria-modal="true"
      aria-label={`360-degree spatial preview of ${preset.title}`}
      data-lenis-prevent
    >
      {/* Dedicated isolated WebGL canvas container (no backdrop-blur over WebGL) */}
      <div ref={canvasMountRef} className="absolute inset-0 h-full w-full" />

      {webglError && (
        <div className="relative z-20 m-auto max-w-md bg-[#111314] p-8 text-center">
          <p className="font-serif text-2xl text-[#F7F7F5]">{webglError}</p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 border border-white/25 px-5 py-2 font-mono text-[10px] tracking-[0.18em] uppercase cursor-pointer"
          >
            Return to Monograph
          </button>
        </div>
      )}

      {/* Subtle top-edge gradient scrim for clean title contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 z-10 h-28 bg-gradient-to-b from-[#090A0B]/88 to-transparent"
      />

      {/* Minimal Top-Left Spec Header & Top-Right Close */}
      <div className="relative z-20 flex items-start justify-between gap-4 px-6 pt-5 md:px-10">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
            360° Spatial Preview · {projectLocation} · {MOOD_LIGHTING[mood].label}
          </p>
          <h2 className="mt-1 font-serif text-2xl leading-none text-[#F7F7F5] md:text-3xl">
            {preset.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close 360-degree spatial preview"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#090A0B]/85 text-[#F7F7F5] transition-colors hover:border-[#9FC2BA] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Screen-Projected Architectural Material Hotspots (static, zero pulsing dots) */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {projectedHotspots.map((pt) => {
          if (!pt.visible) return null;
          const hs = preset.hotspots.find((item) => item.id === pt.id);
          if (!hs) return null;
          const selected = activeHotspot?.id === hs.id;
          return (
            <button
              key={pt.id}
              type="button"
              onClick={() => handleHotspotClick(hs)}
              style={{ transform: `translate(${pt.x}px, ${pt.y}px) translate(-50%, -50%)` }}
              className={`pointer-events-auto absolute top-0 left-0 flex items-center gap-2 border px-2.5 py-1 text-left transition-colors cursor-pointer ${
                selected
                  ? 'border-[#9FC2BA] bg-[#1B3B36]/95 text-[#F7F7F5]'
                  : 'border-white/30 bg-[#090A0B]/80 text-[#EAEAE5] hover:border-[#9FC2BA]'
              }`}
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#9FC2BA]" />
              <span className="font-mono text-[9px] tracking-[0.16em] uppercase whitespace-nowrap">
                {pt.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Hotspot Quiet Architectural Note */}
      {activeHotspot && (
        <div className="pointer-events-auto absolute right-4 bottom-52 left-4 z-20 max-w-xs border border-white/15 bg-[#090A0B]/92 p-4 sm:right-auto sm:bottom-28 sm:left-10">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[9px] tracking-[0.2em] text-[#9FC2BA] uppercase">
                {activeHotspot.material}
              </p>
              <p className="mt-1 font-serif text-lg leading-tight text-[#F7F7F5]">
                {activeHotspot.label}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveHotspot(null)}
              aria-label="Dismiss detail note"
              className="text-[#8E9490] hover:text-[#F7F7F5] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-2 text-xs leading-[1.6] text-[#C8CECB]">{activeHotspot.note}</p>
        </div>
      )}

      {/* Unified Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
      <div className="pointer-events-none absolute right-0 bottom-5 left-0 z-20 flex flex-col items-center px-4">
        <button
          type="button"
          onClick={() => setDockOpen((prev) => !prev)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 border border-white/20 bg-[#090A0B]/88 px-3 py-1 font-mono text-[9px] tracking-[0.18em] text-[#D8DDD9] uppercase transition-colors hover:border-[#9FC2BA] cursor-pointer"
        >
          {dockOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />}
          <span>{dockOpen ? 'Hide Controls' : 'Controls'}</span>
        </button>

        {dockOpen && (
          <div className="pointer-events-auto flex w-full max-w-[1080px] flex-wrap items-center justify-between gap-3 border border-white/15 bg-[#090A0B]/92 px-4 py-3 text-[#F7F7F5] md:flex-nowrap md:px-5">
            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 sm:border-r sm:border-white/12 sm:pr-3">
              {(
                [
                  { id: 'inside', label: '360° Inside' },
                  { id: 'dollhouse', label: 'Dollhouse 3D' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleModeChange(item.id)}
                  className={`px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === item.id
                      ? 'bg-[#1B3B36] text-[#F7F7F5]'
                      : 'text-[#9A9F9B] hover:text-[#F7F7F5]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Lighting Moods */}
            <div className="flex items-center gap-1 sm:border-r sm:border-white/12 sm:pr-3">
              {(['dawn', 'daylight', 'nocturne'] as LightingMood[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => handleMoodChange(m)}
                  className={`px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    mood === m
                      ? 'border-b border-[#9FC2BA] text-[#9FC2BA]'
                      : 'text-[#9A9F9B] hover:text-[#F7F7F5]'
                  }`}
                >
                  {MOOD_LIGHTING[m].label}
                </button>
              ))}
            </div>

            {/* Project Room Angle Bookmarks */}
            <div className="hidden items-center gap-2 lg:flex">
              {preset.bookmarks.map((bm) => (
                <button
                  key={bm.id}
                  type="button"
                  onClick={() => handleBookmarkClick(bm.id)}
                  className={`font-mono text-[10px] tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    activeBookmarkId === bm.id && viewMode === 'inside'
                      ? 'text-[#F7F7F5]'
                      : 'text-[#838A85] hover:text-[#D8DDD9]'
                  }`}
                >
                  {bm.label}
                </button>
              ))}
            </div>

            {/* Compass Heading + Zoom + Reset */}
            <div className="flex items-center gap-2.5">
              {viewMode === 'inside' && (
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#9FC2BA] tabular-nums">
                  <Compass className="h-3.5 w-3.5" />
                  {String(headingDeg).padStart(3, '0')}°
                </span>
              )}
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => controlsApiRef.current?.adjustZoom(6)}
                className="inline-flex h-7 w-7 items-center justify-center border border-white/15 text-[#D8DDD9] hover:border-[#9FC2BA] cursor-pointer"
              >
                <Minus className="h-3 w-3" />
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => controlsApiRef.current?.adjustZoom(-6)}
                className="inline-flex h-7 w-7 items-center justify-center border border-white/15 text-[#D8DDD9] hover:border-[#9FC2BA] cursor-pointer"
              >
                <Plus className="h-3 w-3" />
              </button>
              <button
                type="button"
                aria-label="Reset camera view"
                onClick={() => {
                  setActiveHotspot(null);
                  controlsApiRef.current?.resetView();
                }}
                className="inline-flex h-7 w-7 items-center justify-center border border-white/15 text-[#D8DDD9] hover:border-[#9FC2BA] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
