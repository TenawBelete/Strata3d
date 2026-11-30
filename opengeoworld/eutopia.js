// Eutopia4D entry for OpenGeoWorld. The upstream module exposes its map after the controls are initialized.
// ?place=ie-tower, or ?lat=..&lon=..&name=..&r=.. (radius 100-1000 m): builds that spot in walk mode with
// the generated facades switched off (only mapped data on the walls' shape; plain walls).
import './src/app.js';

const q = new URLSearchParams(location.search);
let spot = null;
if (q.get('place') === 'ie-tower') spot = {lat: 40.477798, lon: -3.689158, name: 'IE Tower, Madrid', r: 150};
else if (q.has('lat') && q.has('lon')) spot = {lat: +q.get('lat'), lon: +q.get('lon'), name: q.get('name') || 'Eutopia4D place', r: +(q.get('r') || 200)};
if (spot && Number.isFinite(spot.lat) && Number.isFinite(spot.lon)) {
  const { pick, map } = window.opengeoworld;
  pick(spot.lat, spot.lon, spot.name);
  map.jumpTo({center: [spot.lon, spot.lat], zoom: 16});
  const radius = document.getElementById('radius');
  radius.value = String(Math.max(100, Math.min(1000, Math.round(spot.r/50)*50)));
  radius.dispatchEvent(new Event('input'));
  document.querySelector('input[value="walk"]').checked = true;
  document.getElementById('genFacades').checked = false;
  document.getElementById('next1').click();
  if (q.get('build') !== '0') setTimeout(() => { const b = document.getElementById('build'); if (!b.disabled) b.click(); }, 900);
}
