# Projection Lab

![Projection Lab: the globe at sunset over the Middle East, with city lights, an aurora and the atmosphere](screenshot.jpg)

An interactive playground for seeing how maps bend the world. Watch the Earth morph smoothly between flat map projections (Plate Carrée, Mercator, Gall–Peters, Robinson, Sinusoidal, Transverse) and 3D shapes (globe, cylinder, cone, disc world, torus), then fly around it like Google Earth: zoom from space down to street level, tilt to see real 3D mountains, and watch sun shadows, city lights, live clouds and auroras for any time and date. Every map source is free and needs no API key. Built with React, Three.js and TypeScript.
This project was basically entirely programmed by AI.

**Try it:** https://arand4.github.io/Projection-lab/ · **What's new:** [CHANGELOG.md](CHANGELOG.md)

## Features

### 🌍 Map Layers (no API keys needed)
- **Satellite** - NASA Blue Marble for the whole Earth, Esri World Imagery down to street level when zoomed in
- **NASA daily** - Yesterday's satellite imagery (VIIRS on NOAA-20) from NASA EOSDIS
- **Topographic** - OpenTopoMap
- **OpenStreetMap** - Standard OSM style
- **Esri Topo** - Esri World Topographic Map
- **Dark** - Esri Dark Gray Canvas
- **Overlays** - Place names (Esri), hiking, cycling and mountain-bike routes (Waymarked Trails), railways (OpenRailwayMap)

### 🗺️ 2D Projections
- Standard (Plate Carrée)
- Gall-Peters (Equal Area)
- Mercator (Navigational)
- Robinson (Pseudocylindrical)
- Sinusoidal (Equal Area)
- Infinite (Transverse)

### 📦 3D Visualizations
- Sphere
- Disc World
- Cone
- Cylinder
- Torus

### ✨ Visual Features
- **Zoom-dependent detail** - Map tiles load in finer and finer detail as you zoom, on every projection and 3D shape
- **Map-style controls** - The point you grab stays under the cursor; flick and let go to spin; zoom goes towards the cursor, right down to street level
- **Tilt and turn** - Shift-, Ctrl- or right-drag (two fingers on touch) tilts the view like Google Earth; a compass shows the heading and resets the view
- **Terrain shading** - Choose hillshade or sun shadows (never both). Mountains cast shadows for the chosen time and date, traced towards the sun over real elevation data (true heights, Earth's curvature, soft edges)
- **Clean morphs** - 3D shapes curl out of the flat map; globe, cylinder, cone and disc morph directly into each other
- **Terrain** - Relief (3D heights with a fine mesh close up, hillshading; exaggeration when zoomed out, true heights close up) and colour-by-height, from real elevation data
- **Water effect** - Moving ripples, sky reflections and sun glitter on seas and lakes
- **Day/Night with city lights** - Real-time terminator with warm twilight, and NASA Black Marble city lights
- **Clouds** - Volumetric low, mid and high clouds from current weather (Open-Meteo cloud cover, refreshed every 3 hours), with cloud shadows on the ground
- **Auroras** - Around both magnetic poles on the night side, sized and brightened by live NOAA activity, strongest near the equinoxes
- **Disc world ice** - Icicles hanging off the rim of the disc
- **Atmosphere on every 3D shape**
- **Sky and haze** - Low down you see a blue sky (warm at sunrise and sunset, dark at night) and distant land fading into haze
- **Atmosphere, sun glint, stars and Milky Way**
- **Grid overlay** - Thin graticule every 15° with a highlighted equator
- **Remembers your settings** between visits
- Slow-motion morphs for a closer look: add `?morphspeed=0.25` to the address

## Technologies

- **React** - UI framework
- **Three.js** - 3D rendering engine
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first styling
- **Lucide Icons** - Modern icon library
## Credits

### Map Data
- [NASA Blue Marble](https://visibleearth.nasa.gov/collection/1484/blue-marble) - Imagery courtesy of NASA's Earth Observatory
- [NASA EOSDIS GIBS](https://earthdata.nasa.gov/eosdis/science-system-description/eosdis-components/gibs) - VIIRS satellite imagery and Black Marble night lights
- [OpenTopoMap](https://opentopomap.org/)
- [SRTM](https://www2.jpl.nasa.gov/srtm/)
- [Esri](https://www.esri.com/en-us/legal/terms/data-attributions) - World Imagery, World Topo Map, Dark Gray Canvas, Boundaries and Places
- [AWS Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) - elevation (SRTM, GMTED2010, ETOPO1 and others)
- [Waymarked Trails](https://waymarkedtrails.org/) and [OpenRailwayMap](https://www.openrailwaymap.org/)
- © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)

## License

Map data is subject to the licenses of their respective providers. See attribution links above for details.
