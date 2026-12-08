# Changelog

## 2026-12-08 — Fixes and clean-up

- **Clouds:** if the weather download fails, the app now waits a minute before trying again, instead of retrying non-stop and using up the daily allowance.
- **Loading spinner** no longer gets stuck when you switch away from Satellite before its world picture has loaded.
- **Ski pistes:** switching to another overlay while the resort list is still loading no longer brings the ski markers back.
- **Map tiles** that fail to load (for example during a short signal drop) are tried again after a minute instead of staying blurry.
- Removed leftovers from the starter template (Gemini code, unused settings) and the broken deploy workflow; added a test for the sun position (`npm test`).

## 2026-11-27 — Clouds and fixes

- **Nicer clouds.** Puffy low cloud, smooth mid-level sheets and thin streaky cirrus, with thin veils at the edges and thicker cores. Weather-system swirls from far away, small cumulus cells close up. Brighter sunlit tops, softer shading, a bright rim towards the sun.
- **Cloud shadows** on the ground below the clouds.
- **Weather is kept for 3 hours**, so the clouds show straight away on the next visit.
- **Atmosphere no longer flickers** when tilted low, standing still or moving.
- **Grabbing near the poles** now moves the globe the same way as anywhere else.

## 2026-11-27 — Graphics overhaul

### Maps and detail
- **Detail as you zoom.** Map tiles load in finer and finer detail as you zoom, on every flat map and 3D shape, right down to street level (satellite to about 30 cm per pixel).
- **More maps, no API keys needed.** New base maps: Sentinel-2 cloud-free satellite, NASA relief and sea floor, OSM Germany, Esri Streets, Esri Topo, National Geographic, Physical, Shaded relief, Ocean, Light grey and Dark. New overlays: Roads, Coastlines, Sea marks and Ski pistes.
- **Replaced broken maps.** Humanitarian (server down) became Esri Topo; Carto Dark and Carto place names (now need an API key) became Esri Dark Gray and Esri place names. NASA daily imagery moved to the NOAA-20 satellite, as the old feed stopped getting new days.
- **Ski resorts.** With Ski pistes on, resorts show as markers when zoomed out (OpenSkiMap); the piste map takes over close up.
- **No more holes.** A tile that fails to load shows a stretched copy of the coarser tile instead of a black square.

### Moving around
- **Grab and drag.** The point you grab stays exactly under the cursor or finger. The map only keeps moving if you let go while still moving it (a fling).
- **Zoom to the cursor**, all the way down to the ground, on the globe and on flat maps.
- **Tilt and turn like Google Earth.** Shift-, Ctrl- or right-drag (two fingers on touch). A compass shows the heading and tilt; click it to reset.
- **Flat maps reset the view.** Switching to a flat map, or between flat maps, glides to a straight-on view of the whole map.
- **Slow spin** slows down the closer you are.

### Shapes and morphs
- **Clean morphs.** Shapes curl out of the flat map instead of collapsing through the middle. Globe, cylinder, cone and disc morph straight into each other.
- **Torus rebuilt** from the normal map: longitude around the ring, latitude around the tube, equator on the outside.
- **Disc world** has ice hanging off its rim.

### Earth and sky
- **Day and night** with city lights (NASA Black Marble), warm twilight and an accurate sun position (NOAA formula).
- **Atmosphere** glows around every 3D shape. Low down you see a blue sky with distant land fading into haze.
- **Clouds** from current weather (Open-Meteo), drawn as a cloud layer lit by the sun. Globe only.
- **Auroras** around both magnetic poles on the night side, sized and brightened by live NOAA activity.
- **Water effect** with moving ripples, sky reflections and sun glitter. Sun glint on the sea uses a real land/water map, so lakes and coasts reflect too.
- **Stars** in different sizes and colours with a faint Milky Way, always behind the shapes.

### Terrain
- **3D heights** from real elevation data, with a fine mesh where you look and true heights close up (exaggeration only when zoomed out).
- **Shading:** choose None, Hillshade or Sun shadows. Sun shadows are traced towards the sun over the terrain for the chosen time and date.
- **Colour by height**, with a legend.

### Panel
- Redesigned side panel: readable text, picture previews of every base map, collapsible sections.
- Remembers your settings between visits.
- Options that don't apply right now are greyed out (for example Spin slowly on flat maps).
- Shared loading spinner while a newly chosen map loads, and an app icon.

### Fixes
- The map no longer jumps to the opposite side of the globe when grabbed.
- Flat-map zoom no longer drifts away from the cursor.
- Stars no longer show through the shapes when zoomed out.
- Fixed a typo in `package.json` that broke installing the project's packages.
