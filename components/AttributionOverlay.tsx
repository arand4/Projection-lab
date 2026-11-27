import React from 'react';
import { MapLayer, OverlayLayer } from '../types';

interface AttributionOverlayProps {
  mapLayer: MapLayer;
  overlayLayer: OverlayLayer;
  sidebarOffset: number;
  showNightLights: boolean;
  showWaterCredit: boolean;
  showTerrain: boolean;
  showClouds?: boolean;
  showAurora?: boolean;
}

interface Attribution {
  text: string;
  links: Array<{ text: string; url: string }>;
}

const OSM = { text: 'OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' };
const ESRI = { text: 'Esri', url: 'https://www.esri.com/en-us/legal/terms/data-attributions' };

const ATTRIBUTIONS: Record<MapLayer, Attribution> = {
  BLUE_MARBLE: {
    text: 'Imagery: ',
    links: [
      { text: 'NASA Blue Marble', url: 'https://visibleearth.nasa.gov/collection/1484/blue-marble' },
      { text: 'Esri, Maxar, Earthstar Geographics, GIS User Community', url: 'https://www.esri.com/en-us/legal/terms/data-attributions' },
    ],
  },
  NASA_VIIRS: {
    text: 'Imagery: ',
    links: [
      { text: 'NASA EOSDIS GIBS', url: 'https://earthdata.nasa.gov/eosdis/science-system-description/eosdis-components/gibs' },
      { text: 'VIIRS (NOAA-20)', url: 'https://www.earthdata.nasa.gov/data/instruments/viirs' },
    ],
  },
  OPENTOPOMAP: {
    text: '© ',
    links: [OSM, { text: 'SRTM', url: 'https://www2.jpl.nasa.gov/srtm/' }, { text: 'OpenTopoMap (CC-BY-SA)', url: 'https://opentopomap.org/' }],
  },
  STANDARD: { text: '© ', links: [OSM] },
  ESRI_TOPO: { text: 'Map: ', links: [{ text: 'Esri, HERE, Garmin, FAO, NOAA, USGS', url: ESRI.url }, OSM] },
  DARK: { text: 'Map: ', links: [{ text: 'Esri, HERE, Garmin', url: ESRI.url }, OSM] },
  SENTINEL2: { text: 'Imagery: ', links: [{ text: 'Sentinel-2 cloudless 2016 by EOX IT Services GmbH (Copernicus Sentinel data 2016)', url: 'https://s2maps.eu' }] },
  NASA_RELIEF: { text: 'Imagery: ', links: [{ text: 'NASA Blue Marble shaded relief and bathymetry', url: 'https://visibleearth.nasa.gov/collection/1484/blue-marble' }] },
  OSM_DE: { text: '© ', links: [OSM, { text: 'OpenStreetMap Deutschland', url: 'https://www.openstreetmap.de/' }] },
  ESRI_STREET: { text: 'Map: ', links: [{ text: 'Esri, HERE, Garmin, USGS, METI/NASA, EPA, USDA', url: ESRI.url }, OSM] },
  NATGEO: { text: 'Map: ', links: [{ text: 'National Geographic, Esri, Garmin, HERE, UNEP-WCMC, USGS, NASA, ESA, METI, NRCAN, GEBCO, NOAA, iPC', url: ESRI.url }] },
  PHYSICAL: { text: 'Map: ', links: [{ text: 'US National Park Service, Esri', url: ESRI.url }] },
  SHADED_RELIEF: { text: 'Map: ', links: [{ text: 'Esri', url: ESRI.url }] },
  OCEAN: { text: 'Map: ', links: [{ text: 'Esri, Garmin, GEBCO, NOAA NGDC and other contributors', url: ESRI.url }] },
  LIGHT: { text: 'Map: ', links: [{ text: 'Esri, HERE, Garmin', url: ESRI.url }, OSM] },
};

const OVERLAY_ATTRIBUTIONS: Record<Exclude<OverlayLayer, 'NONE'>, Attribution> = {
  HIKING_TRAILS: { text: 'Trails: © ', links: [{ text: 'Waymarked Trails', url: 'https://waymarkedtrails.org/' }, OSM] },
  CYCLING_ROUTES: { text: 'Routes: © ', links: [{ text: 'Waymarked Trails', url: 'https://waymarkedtrails.org/' }, OSM] },
  MTB_TRAILS: { text: 'Trails: © ', links: [{ text: 'Waymarked Trails', url: 'https://waymarkedtrails.org/' }, OSM] },
  OPEN_RAILWAY_MAP: { text: 'Railways: © ', links: [{ text: 'OpenRailwayMap', url: 'https://www.openrailwaymap.org/' }, OSM] },
  PLACE_LABELS: { text: 'Places: ', links: [{ text: 'Esri, HERE, Garmin', url: ESRI.url }] },
  ROADS: { text: 'Roads: ', links: [{ text: 'Esri, HERE, Garmin', url: ESRI.url }, OSM] },
  BORDERS: { text: 'Coastlines: ', links: [{ text: 'NASA GIBS, Natural Earth', url: 'https://www.naturalearthdata.com/' }] },
  SEAMARKS: { text: 'Sea marks: © ', links: [{ text: 'OpenSeaMap', url: 'https://www.openseamap.org/' }, OSM] },
  PISTES: { text: 'Pistes: © ', links: [{ text: 'OpenSnowMap', url: 'https://www.opensnowmap.org/' }, { text: 'OpenSkiMap', url: 'https://openskimap.org/' }, OSM] },
};

const NIGHT_LIGHTS: Attribution = {
  text: 'Night lights: ',
  links: [{ text: 'NASA Black Marble', url: 'https://earthobservatory.nasa.gov/features/NightLights' }],
};
const WATER: Attribution = { text: 'Water: © ', links: [OSM] };
const TERRAIN: Attribution = {
  text: 'Terrain: ',
  links: [{ text: 'AWS Terrain Tiles (SRTM, GMTED, ETOPO1 and others)', url: 'https://github.com/tilezen/joerd/blob/master/docs/attribution.md' }],
};

const Line: React.FC<{ a: Attribution }> = ({ a }) => (
  <div className="whitespace-nowrap">
    <span>{a.text}</span>
    {a.links.map((link, i) => (
      <React.Fragment key={link.url + i}>
        {i > 0 && <span className="mx-1 text-zinc-600">·</span>}
        <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline transition-colors">{link.text}</a>
      </React.Fragment>
    ))}
  </div>
);

const AttributionOverlay: React.FC<AttributionOverlayProps> = ({ mapLayer, overlayLayer, sidebarOffset, showNightLights, showWaterCredit, showTerrain, showClouds, showAurora }) => {
  const overlay = overlayLayer !== 'NONE' ? OVERLAY_ATTRIBUTIONS[overlayLayer] : null;
  return (
    <div
      className="fixed bottom-3 z-30 text-right text-[11px] leading-[1.5] text-zinc-400 [text-shadow:0_1px_3px_rgba(0,0,0,0.9)] transition-[right] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] max-w-[calc(100vw-28px)]"
      style={{ right: `${sidebarOffset + 14}px` }}
    >
      <Line a={ATTRIBUTIONS[mapLayer] ?? ATTRIBUTIONS.BLUE_MARBLE} />
      {overlay && <Line a={overlay} />}
      {showTerrain && <Line a={TERRAIN} />}
      {showClouds && <Line a={{ text: 'Clouds: ', links: [{ text: 'Open-Meteo.com (current weather)', url: 'https://open-meteo.com/' }] }} />}
      {showAurora && <Line a={{ text: 'Aurora activity: ', links: [{ text: 'NOAA Space Weather Prediction Center', url: 'https://www.swpc.noaa.gov/' }] }} />}
      {(showNightLights || showWaterCredit) && (
        <div className="whitespace-nowrap flex justify-end gap-3">
          {showNightLights && <Line a={NIGHT_LIGHTS} />}
          {showWaterCredit && <Line a={WATER} />}
        </div>
      )}
    </div>
  );
};

export default AttributionOverlay;
