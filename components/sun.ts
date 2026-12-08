/**
 * Where the sun is overhead, from UTC time (hours) and day of the year.
 * NOAA solar position: declination and equation of time (accurate to about a minute).
 * Returns radians: decl = latitude, lon = longitude of the point under the sun.
 */
export function subsolarPoint(hours: number, dayOfYear: number) {
  const gam = (2 * Math.PI / 365) * (dayOfYear - 1 + (hours - 12) / 24);
  const decl = 0.006918 - 0.399912 * Math.cos(gam) + 0.070257 * Math.sin(gam) - 0.006758 * Math.cos(2 * gam)
    + 0.000907 * Math.sin(2 * gam) - 0.002697 * Math.cos(3 * gam) + 0.00148 * Math.sin(3 * gam);
  const eqTime = 229.18 * (0.000075 + 0.001868 * Math.cos(gam) - 0.032077 * Math.sin(gam) - 0.014615 * Math.cos(2 * gam) - 0.040849 * Math.sin(2 * gam));
  const lon = (-15 * (hours - 12 + eqTime / 60)) * (Math.PI / 180);
  return { decl, lon };
}
