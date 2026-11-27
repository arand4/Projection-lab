export interface Vector2 {
  x: number;
  y: number;
}

export type ViewMode =
  | 'STANDARD'
  | 'MERCATOR'
  | 'GALL_PETERS'
  | 'SINUSOIDAL'
  | 'ROBINSON'
  | 'INFINITE'
  | 'TORUS'
  | 'SPHERE'
  | 'CYLINDER'
  | 'CONE'
  | 'DISC';

export type MapLayer =
  | 'BLUE_MARBLE'   // Satellite: NASA Blue Marble, Esri imagery when zoomed in
  | 'SENTINEL2'
  | 'NASA_VIIRS'
  | 'NASA_RELIEF'
  | 'OPENTOPOMAP'
  | 'STANDARD'
  | 'OSM_DE'
  | 'ESRI_STREET'
  | 'ESRI_TOPO'
  | 'NATGEO'
  | 'PHYSICAL'
  | 'SHADED_RELIEF'
  | 'OCEAN'
  | 'LIGHT'
  | 'DARK';

export type OverlayLayer = 'NONE' | 'PLACE_LABELS' | 'ROADS' | 'BORDERS' | 'HIKING_TRAILS' | 'CYCLING_ROUTES' | 'MTB_TRAILS' | 'OPEN_RAILWAY_MAP' | 'SEAMARKS' | 'PISTES';

export type Shading = 'NONE' | 'HILLSHADE' | 'SHADOWS';

export interface MapSettings {
  zoom: number;
  rotation: Vector2;
  showGrid: boolean;
  showAtmosphere: boolean;
  showStars: boolean;
  showDayNight: boolean;
  showWater: boolean;
  showRelief: boolean;
  showHeightColors: boolean;
  shading: Shading;
  showClouds: boolean;
  showAurora: boolean;
  reliefScale: number; // height exaggeration
  autoRotate: boolean;
  viewMode: ViewMode;
  mapLayer: MapLayer;
  overlayLayer: OverlayLayer;
  timeOfDay: number; // 0-24 hours
  dayOfYear: number; // 1-366
}
