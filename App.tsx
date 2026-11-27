import React, { useState, useCallback, useRef, useEffect } from 'react';
import MapCanvas from './components/MapCanvas';
import { BASE_MAPS, BASE_ORDER } from './components/sources';
import { MapSettings, ViewMode, MapLayer, OverlayLayer, Shading } from './types';
import {
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Layers,
  Globe,
  Map as MapIcon,
  Box,
  Footprints,
  Bike,
  Mountain,
  Train,
  Tag,
  Ban,
  SlidersHorizontal,
  Sun,
  RotateCcw,
  Github,
  Mountain as MountainIcon,
  Route,
  Flag,
  Anchor,
  Snowflake,
} from 'lucide-react';

const STORAGE_KEY = 'projection-lab-settings-v1';
const UI_KEY = 'projection-lab-ui-v1';

const nowTime = () => {
  const now = new Date();
  return {
    timeOfDay: now.getUTCHours() + now.getUTCMinutes() / 60,
    dayOfYear: Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000),
  };
};

const loadJson = <T,>(key: string): Partial<T> => {
  try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch { return {}; }
};
const saveJson = (key: string, value: unknown) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
};

// Maps that were replaced: Humanitarian (server down), Carto (now needs an API key)
const migrate = (saved: Partial<MapSettings>): Partial<MapSettings> => {
  const out = { ...saved };
  const renamed: Record<string, MapLayer> = { HOT: 'ESRI_TOPO', CARTODARK: 'DARK', CARTOVOYAGER: 'STANDARD' };
  if (out.mapLayer && renamed[out.mapLayer as string]) out.mapLayer = renamed[out.mapLayer as string];
  if (out.mapLayer && !(out.mapLayer in BASE_MAPS)) delete out.mapLayer;
  const old = saved as Record<string, unknown>;
  if (!out.shading) out.shading = old.showShadows ? 'SHADOWS' : 'HILLSHADE';
  return out;
};

const MODES_3D: ViewMode[] = ['SPHERE', 'TORUS', 'CYLINDER', 'CONE', 'DISC'];

/* ---------- small shape icons drawn to match the morphs ---------- */
const ShapeIcon: React.FC<{ shape: ViewMode }> = ({ shape }) => {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden>
      {shape === 'SPHERE' && (<g {...common}><circle cx="16" cy="16" r="11" /><ellipse cx="16" cy="16" rx="4.5" ry="11" /><path d="M5 16h22M7 10.5h18M7 21.5h18" opacity=".6" /></g>)}
      {shape === 'CYLINDER' && (<g {...common}><ellipse cx="16" cy="7.5" rx="9" ry="3" /><path d="M7 7.5v17M25 7.5v17" /><path d="M7 24.5a9 3 0 0 0 18 0" /><path d="M7 16a9 3 0 0 0 18 0" opacity=".5" /></g>)}
      {shape === 'CONE' && (<g {...common}><path d="M16 4 6.5 24.5M16 4l9.5 20.5" /><ellipse cx="16" cy="24.5" rx="9.5" ry="3" /><path d="M10.6 15.5a5.4 1.8 0 0 0 10.8 0" opacity=".5" /></g>)}
      {shape === 'DISC' && (<g {...common}><ellipse cx="16" cy="17" rx="12" ry="6" /><ellipse cx="16" cy="17" rx="6.5" ry="3.2" opacity=".55" /><circle cx="16" cy="17" r="1" fill="currentColor" /></g>)}
      {shape === 'TORUS' && (<g {...common}><ellipse cx="16" cy="16" rx="12" ry="7" /><path d="M10 15.5c3.5 3 8.5 3 12 0" /><path d="M11.5 17c3 -2 6 -2 9 0" /></g>)}
    </svg>
  );
};

/* ---------- small outline drawings of each flat projection ---------- */
const ProjectionIcon: React.FC<{ id: ViewMode }> = ({ id }) => {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 };
  return (
    <svg viewBox="0 0 36 22" width="34" height="21" aria-hidden className="shrink-0">
      {id === 'STANDARD' && <rect x="2" y="3" width="32" height="16" rx="1" {...p} />}
      {id === 'GALL_PETERS' && <rect x="2" y="5" width="32" height="12" rx="1" {...p} />}
      {id === 'MERCATOR' && <><rect x="5" y="1" width="26" height="20" rx="1" {...p} /><path d="M5 11h26" {...p} opacity=".4" /></>}
      {id === 'ROBINSON' && <path d="M5 3h26c2.5 4 3.5 6 3.5 8s-1 4-3.5 8H5c-2.5-4-3.5-6-3.5-8S2.5 7 5 3Z" {...p} />}
      {id === 'SINUSOIDAL' && <path d="M18 2C9 6 2 9 2 11s7 5 16 9c9-4 16-7 16-9s-7-5-16-9Z" {...p} />}
      {id === 'INFINITE' && <><rect x="8" y="1" width="20" height="20" rx="1" {...p} /><path d="M8 7c4 3 16 3 20 0M8 15c4-3 16-3 20 0" {...p} opacity=".5" /></>}
    </svg>
  );
};

/* ---------- building blocks ---------- */
const Section: React.FC<{ title: string; icon: React.ReactNode; open: boolean; onToggle: () => void; hint?: string; children: React.ReactNode }> = ({ title, icon, open, onToggle, hint, children }) => (
  <section className="border-b border-white/[0.06] last:border-b-0">
    <button onClick={onToggle} className="w-full flex items-center gap-2.5 py-3 text-left group">
      <span className="text-zinc-500 group-hover:text-zinc-300 transition-colors">{icon}</span>
      <span className="text-[13px] font-semibold text-zinc-200">{title}</span>
      {hint && !open && <span className="text-[11px] text-zinc-500 truncate">{hint}</span>}
      <ChevronDown size={15} className={`ml-auto text-zinc-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
    </button>
    <div className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
      <div className="overflow-hidden"><div className="pb-4">{children}</div></div>
    </div>
  </section>
);

const Switch: React.FC<{ label: string; on: boolean; onChange: () => void; note?: string; disabled?: boolean; why?: string }> = ({ label, on, onChange, note, disabled, why }) => (
  <button onClick={onChange} disabled={disabled} title={disabled ? why : undefined} className={`w-full flex items-center justify-between py-1.5 group transition-opacity ${disabled ? 'opacity-35 cursor-not-allowed' : ''}`} role="switch" aria-checked={on}>
    <span className="text-[13px] text-zinc-300 group-hover:text-white transition-colors">
      {label}{note && <span className="ml-1.5 text-[11px] text-zinc-500">{note}</span>}
    </span>
    <span className={`relative w-9 h-5 rounded-full transition-colors duration-300 ${on ? 'bg-sky-500' : 'bg-zinc-700'}`}>
      <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-300 ${on ? 'translate-x-4' : ''}`} />
    </span>
  </button>
);

const Slider: React.FC<{ label: string; value: number; min: number; max: number; step: number; display: string; onChange: (v: number) => void }> = ({ label, value, min, max, step, display, onChange }) => (
  <label className="block py-1.5">
    <div className="flex items-center justify-between mb-1.5">
      <span className="text-[13px] text-zinc-300">{label}</span>
      <span className="text-xs font-mono text-amber-300 tabular-nums">{display}</span>
    </div>
    <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
  </label>
);

/* ---------- app ---------- */
const App: React.FC = () => {
  const [settings, setSettings] = useState<MapSettings>(() => ({
    zoom: 1.0,
    rotation: { x: 0, y: 0 },
    showGrid: true,
    showAtmosphere: true,
    showStars: true,
    showDayNight: true,
    showWater: false,
    showRelief: false,
    showHeightColors: false,
    shading: 'HILLSHADE',
    showClouds: false,
    showAurora: false,
    reliefScale: 15,
    autoRotate: false,
    viewMode: 'SPHERE',
    mapLayer: 'BLUE_MARBLE',
    overlayLayer: 'NONE',
    ...migrate(loadJson<MapSettings>(STORAGE_KEY)),
    ...nowTime(), // time always starts at "now"
  }));

  const [ui, setUi] = useState(() => ({
    sidebar: typeof window === 'undefined' || window.innerWidth >= 640,
    shape: true, flat: true, base: true, overlay: false, terrain: false, display: false, sun: false,
    ...loadJson<Record<string, boolean>>(UI_KEY),
  }));
  const toggleUi = (k: keyof typeof ui) => setUi((u) => ({ ...u, [k]: !u[k] }));

  const [resetOrbitTrigger, setResetOrbitTrigger] = useState(0);
  const last2DMode = useRef<ViewMode>(MODES_3D.includes(settings.viewMode) ? 'STANDARD' : settings.viewMode);

  useEffect(() => {
    const { timeOfDay, dayOfYear, ...rest } = settings;
    saveJson(STORAGE_KEY, rest);
  }, [settings]);
  useEffect(() => { const { sidebar, ...rest } = ui; saveJson(UI_KEY, rest); }, [ui]);

  const set = <K extends keyof MapSettings>(key: K, value: MapSettings[K]) => setSettings((s) => ({ ...s, [key]: value }));
  const flip = (key: 'showGrid' | 'showAtmosphere' | 'showStars' | 'showDayNight' | 'autoRotate' | 'showWater' | 'showRelief' | 'showHeightColors' | 'showClouds' | 'showAurora') => setSettings((s) => ({ ...s, [key]: !s[key] }));

  const setMode = useCallback((target: ViewMode) => {
    if (!MODES_3D.includes(target)) last2DMode.current = target;
    setSettings((s) => ({ ...s, viewMode: target }));
  }, []);

  // Clicking the active 3D shape flattens it back to the last flat map
  const pick3D = (target: ViewMode) => setMode(settings.viewMode === target ? last2DMode.current : target);

  const formatTime = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')} UTC`;
  const formatDay = (d: number) => new Date(new Date().getFullYear(), 0, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

  const shapes: { id: ViewMode; name: string }[] = [
    { id: 'SPHERE', name: 'Globe' },
    { id: 'CYLINDER', name: 'Cylinder' },
    { id: 'CONE', name: 'Cone' },
    { id: 'DISC', name: 'Disc' },
    { id: 'TORUS', name: 'Torus' },
  ];

  const projections: { id: ViewMode; name: string; note: string }[] = [
    { id: 'STANDARD', name: 'Plate Carrée', note: 'Equirectangular, the simple grid' },
    { id: 'GALL_PETERS', name: 'Gall–Peters', note: 'Equal area, stretched shapes' },
    { id: 'MERCATOR', name: 'Mercator', note: 'True angles, for navigation' },
    { id: 'ROBINSON', name: 'Robinson', note: 'A balanced compromise' },
    { id: 'SINUSOIDAL', name: 'Sinusoidal', note: 'Equal area, true parallels' },
    { id: 'INFINITE', name: 'Transverse', note: 'Rotated 90°, repeats endlessly' },
  ];

  const baseMaps = BASE_ORDER
    .map((id) => ({ id, name: BASE_MAPS[id].name, thumb: BASE_MAPS[id].thumb }));

  const overlays: { id: OverlayLayer; name: string; icon: React.ElementType }[] = [
    { id: 'NONE', name: 'None', icon: Ban },
    { id: 'PLACE_LABELS', name: 'Place names', icon: Tag },
    { id: 'ROADS', name: 'Roads', icon: Route },
    { id: 'BORDERS', name: 'Coastlines', icon: Flag },
    { id: 'HIKING_TRAILS', name: 'Hiking', icon: Footprints },
    { id: 'CYCLING_ROUTES', name: 'Cycling', icon: Bike },
    { id: 'MTB_TRAILS', name: 'Mountain bike', icon: Mountain },
    { id: 'OPEN_RAILWAY_MAP', name: 'Railways', icon: Train },
    { id: 'SEAMARKS', name: 'Sea marks', icon: Anchor },
    { id: 'PISTES', name: 'Ski pistes', icon: Snowflake },
  ];

  const is3D = MODES_3D.includes(settings.viewMode);
  const isGlobe = settings.viewMode === 'SPHERE';
  const sunMatters = settings.showDayNight || settings.shading === 'SHADOWS' || settings.showAurora;
  const SIDEBAR_W = 340;
  const currentName = is3D
    ? shapes.find((s) => s.id === settings.viewMode)?.name
    : projections.find((p) => p.id === settings.viewMode)?.name;

  return (
    <div className="flex h-screen w-screen bg-[#01020a] font-sans text-zinc-100 overflow-hidden antialiased">
      <div className="relative flex-1 h-full">
        <MapCanvas settings={settings} sidebarOffset={ui.sidebar ? SIDEBAR_W : 0} resetOrbitTrigger={resetOrbitTrigger} />
        {!ui.sidebar && (
          <button
            onClick={() => toggleUi('sidebar')}
            className="absolute top-4 right-4 z-50 flex items-center gap-2 pl-3 pr-4 py-2 rounded-full bg-zinc-900/75 backdrop-blur-xl border border-white/10 hover:bg-zinc-800/90 transition-colors shadow-xl text-[13px] text-zinc-200"
          >
            <ChevronLeft size={16} /> {currentName}
          </button>
        )}
      </div>

      <aside
        className={`fixed top-0 right-0 h-full z-40 w-full sm:w-[340px] bg-zinc-950/80 backdrop-blur-2xl border-l border-white/[0.07] shadow-[-20px_0_60px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${ui.sidebar ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="h-full flex flex-col">
          {/* header */}
          <header className="flex items-center gap-3 px-5 pt-5 pb-3">
            <div className="w-9 h-9 rounded-full shrink-0 shadow-[0_0_18px_rgba(56,189,248,0.35)]" style={{ background: 'radial-gradient(circle at 35% 30%, #7dd3fc, #0369a1 55%, #082f49)' }} />
            <div className="min-w-0">
              <h1 className="text-[15px] font-semibold tracking-tight text-white leading-tight">Projection Lab</h1>
              <p className="text-xs text-zinc-500 leading-tight">How maps bend the world</p>
            </div>
            <button onClick={() => toggleUi('sidebar')} className="ml-auto p-2 -mr-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 transition-colors" aria-label="Hide panel">
              <ChevronRight size={18} />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-5 pb-4 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.12)_transparent]">
            <Section title="3D shape" icon={<Box size={16} />} open={ui.shape} onToggle={() => toggleUi('shape')} hint={is3D ? currentName : 'Flat'}>
              <div className="grid grid-cols-5 gap-1.5">
                {shapes.map((s) => {
                  const active = settings.viewMode === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => pick3D(s.id)}
                      title={active ? 'Click again to flatten' : s.name}
                      className={`flex flex-col items-center gap-1 pt-2 pb-1.5 rounded-lg border transition-all duration-200 ${active ? 'bg-sky-500/15 border-sky-400/60 text-sky-200 shadow-[0_0_14px_rgba(56,189,248,0.18)]' : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.07]'}`}
                    >
                      <ShapeIcon shape={s.id} />
                      <span className="text-[11px]">{s.name}</span>
                    </button>
                  );
                })}
              </div>
              {is3D && (
                <button onClick={() => setMode(last2DMode.current)} className="mt-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
                  Flatten to {projections.find((p) => p.id === last2DMode.current)?.name}
                </button>
              )}
            </Section>

            <Section title="Flat map" icon={<MapIcon size={16} />} open={ui.flat} onToggle={() => toggleUi('flat')} hint={!is3D ? currentName : undefined}>
              <div className="space-y-1">
                {projections.map((p) => {
                  const active = settings.viewMode === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setMode(p.id)}
                      className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-colors duration-200 ${active ? 'bg-white/[0.09] text-white' : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'}`}
                    >
                      <span className={active ? 'text-sky-300' : 'text-zinc-500'}><ProjectionIcon id={p.id} /></span>
                      <span className="min-w-0">
                        <span className="block text-[13px] font-medium leading-tight">{p.name}</span>
                        <span className="block text-[11px] text-zinc-500 leading-tight mt-0.5">{p.note}</span>
                      </span>
                      {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </Section>

            <Section title="Base map" icon={<Globe size={16} />} open={ui.base} onToggle={() => toggleUi('base')} hint={baseMaps.find((b) => b.id === settings.mapLayer)?.name}>
              <div className="grid grid-cols-3 gap-2">
                {baseMaps.map((b) => {
                  const active = settings.mapLayer === b.id;
                  return (
                    <button key={b.id} onClick={() => set('mapLayer', b.id)} className="group text-left">
                      <span className={`block aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all duration-200 ${active ? 'border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.3)]' : 'border-transparent opacity-70 group-hover:opacity-100'}`}>
                        <img src={b.thumb} alt="" loading="lazy" crossOrigin="anonymous" className="w-full h-full object-cover bg-zinc-800" style={{ objectPosition: '50% 38%' }} />
                      </span>
                      <span className={`block mt-1 text-[11px] truncate ${active ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'}`}>{b.name}</span>
                    </button>
                  );
                })}
              </div>
            </Section>

            <Section title="Overlay" icon={<Layers size={16} />} open={ui.overlay} onToggle={() => toggleUi('overlay')} hint={settings.overlayLayer !== 'NONE' ? overlays.find((o) => o.id === settings.overlayLayer)?.name : undefined}>
              <div className="flex flex-wrap gap-1.5">
                {overlays.map((o) => {
                  const active = settings.overlayLayer === o.id;
                  return (
                    <button
                      key={o.id}
                      onClick={() => set('overlayLayer', o.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs transition-colors duration-200 ${active ? 'bg-sky-500/15 border-sky-400/60 text-sky-100' : 'border-white/[0.08] text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.05]'}`}
                    >
                      <o.icon size={13} /> {o.name}
                    </button>
                  );
                })}
              </div>
            </Section>

            <Section title="Terrain" icon={<MountainIcon size={16} />} open={ui.terrain} onToggle={() => toggleUi('terrain')} hint={settings.showRelief || settings.showHeightColors || settings.shading !== 'NONE' ? 'On' : undefined}>
              <Switch label="3D heights" on={settings.showRelief} onChange={() => flip('showRelief')} />
              <div className={`transition-opacity duration-300 ${settings.showRelief ? '' : 'opacity-35 pointer-events-none'}`}>
                <Slider label="Exaggeration (zoomed out)" value={settings.reliefScale} min={1} max={60} step={1} display={`${settings.reliefScale}×`} onChange={(v) => set('reliefScale', v)} />
              </div>
              <div className="py-1.5">
                <div className="text-[13px] text-zinc-300 mb-1.5">Shading</div>
                <div className="grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                  {([['NONE', 'None'], ['HILLSHADE', 'Hillshade'], ['SHADOWS', 'Sun shadows']] as [Shading, string][]).map(([id, name]) => (
                    <button key={id} onClick={() => set('shading', id)} className={`py-1.5 rounded-md text-xs transition-colors ${settings.shading === id ? 'bg-sky-500/25 text-sky-100' : 'text-zinc-400 hover:text-zinc-100'}`}>{name}</button>
                  ))}
                </div>
                {settings.shading === 'SHADOWS' && <p className="mt-1.5 text-[11px] text-zinc-500">Shadows cast by the sun at the time and date set below.</p>}
              </div>
              <Switch label="Colour by height" on={settings.showHeightColors} onChange={() => flip('showHeightColors')} />
              {settings.showHeightColors && (
                <div className="mt-1.5">
                  <div className="h-2.5 rounded-full" style={{ background: 'linear-gradient(90deg, #0d2152 0%, #296bb3 18%, #5ca3d9 30%, #9ed6ed 36%, #3d853f 38%, #80b35c 46%, #d9cc80 58%, #b8854f 70%, #8c807a 82%, #f7f7fa 100%)' }} />
                  <div className="flex justify-between text-[10px] text-zinc-500 mt-1 tabular-nums">
                    <span>−6000 m</span><span>0</span><span>1000</span><span>2000</span><span>5500 m</span>
                  </div>
                </div>
              )}
            </Section>

            <Section title="Sun and time" icon={<Sun size={16} />} open={ui.sun} onToggle={() => toggleUi('sun')} hint={sunMatters ? formatTime(settings.timeOfDay) : 'Off'}>
              <Switch label="Day and night" on={settings.showDayNight} onChange={() => flip('showDayNight')} />
              <div className={`transition-opacity duration-300 ${sunMatters ? '' : 'opacity-35 pointer-events-none'}`}>
                <Slider label="Time" value={settings.timeOfDay} min={0} max={24} step={0.05} display={formatTime(settings.timeOfDay)} onChange={(v) => set('timeOfDay', v)} />
                <Slider label="Date" value={settings.dayOfYear} min={1} max={365} step={1} display={formatDay(settings.dayOfYear)} onChange={(v) => set('dayOfYear', v)} />
                <button onClick={() => setSettings((s) => ({ ...s, ...nowTime() }))} className="mt-1 flex items-center gap-1.5 text-xs text-amber-300/80 hover:text-amber-200 transition-colors">
                  <RotateCcw size={12} /> Back to now
                </button>
              </div>
            </Section>

            <Section title="Display" icon={<SlidersHorizontal size={16} />} open={ui.display} onToggle={() => toggleUi('display')}>
              <Switch label="Grid lines" on={settings.showGrid} onChange={() => flip('showGrid')} />
              <Switch label="Water effect" note="waves and reflections" on={settings.showWater} onChange={() => flip('showWater')} />
              <Switch label="Atmosphere" note="3D shapes" on={settings.showAtmosphere} onChange={() => flip('showAtmosphere')} disabled={!is3D} why="Only on 3D shapes" />
              <Switch label="Clouds" note="live weather, globe" on={settings.showClouds} onChange={() => flip('showClouds')} disabled={!isGlobe} why="Only on the globe" />
              <Switch label="Auroras" note="live activity, globe" on={settings.showAurora} onChange={() => flip('showAurora')} disabled={!isGlobe} why="Only on the globe" />
              <Switch label="Stars" on={settings.showStars} onChange={() => flip('showStars')} />
              <Switch label="Spin slowly" on={settings.autoRotate} onChange={() => flip('autoRotate')} disabled={!is3D} why="Only on 3D shapes" />
              <p className="mt-2 text-[11px] leading-relaxed text-zinc-500">
                Drag to move · scroll or pinch to zoom · <span className="text-zinc-300">Shift</span>, <span className="text-zinc-300">Ctrl</span> or right-drag to tilt and turn (two fingers up/down on touch) · click the compass to reset.
              </p>
            </Section>
          </div>

          {/* footer */}
          <footer className="px-5 py-3 border-t border-white/[0.06] flex items-center gap-3">
            <button onClick={() => setResetOrbitTrigger((t) => t + 1)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-xs text-zinc-300 transition-colors">
              <RotateCcw size={13} /> Reset view
            </button>
            <a href="https://github.com/arand4/Projection-lab" target="_blank" rel="noopener noreferrer" className="ml-auto flex items-center gap-1.5 text-[11px] text-zinc-500 hover:text-zinc-300 transition-colors">
              <Github size={13} /> Source · GPL v3
            </a>
          </footer>
        </div>
      </aside>
    </div>
  );
};

export default App;
