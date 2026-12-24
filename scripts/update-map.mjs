// Downloads country borders and writes src/data/world-map.json.
// Source: Natural Earth (public domain), https://www.naturalearthdata.com/
// Run with: npm run map
import { writeFileSync } from 'node:fs';
import { geoArea, geoEqualEarth, geoPath } from 'd3-geo';

const BASE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/';
const WIDTH = 960;
const HEIGHT = 470;
// Dutch names for places that Natural Earth does not list on their own.
const EXTRA_NL = [
  ['BES', 'Caribisch Nederland'],
  ['CXR', 'Christmaseiland'],
  ['GUF', 'Frans-Guyana'],
  ['GLP', 'Guadeloupe'],
  ['MTQ', 'Martinique'],
  ['MYT', 'Mayotte'],
  ['REU', 'Réunion'],
];

const load = async (name) => (await (await fetch(BASE + name)).json()).features;
const iso3 = (p) => (p.ISO_A3_EH !== '-99' ? p.ISO_A3_EH : p.ADM0_A3);

// The everyday Dutch name, such as "China". Natural Earth gives the formal one.
const dutchNames = new Intl.DisplayNames('nl', { type: 'region' });
function dutch(p) {
  const code = p.ISO_A2_EH;
  const name = /^[A-Z]{2}$/.test(code) ? dutchNames.of(code) : code;
  return name && name !== code ? name : p.NAME_NL;
}

// d3 reads a ring as "everything outside it" when it runs the wrong way. Turn such rings around.
function fixWinding(feature) {
  if (geoArea(feature) < 2 * Math.PI) return feature;
  const flip = (polygon) => polygon.map((ring) => [...ring].reverse());
  const g = feature.geometry;
  const coordinates = g.type === 'Polygon' ? flip(g.coordinates) : g.coordinates.map(flip);
  return { ...feature, geometry: { ...g, coordinates } };
}

const shapes = (await load('ne_110m_admin_0_countries.geojson')).filter((f) => f.properties.ADM0_A3 !== 'ATA');
const names = await load('ne_50m_admin_0_countries.geojson');

const projection = geoEqualEarth().fitSize([WIDTH, HEIGHT], { type: 'Sphere' });
const path = geoPath(projection).digits(1);

const data = {
  source: { name: 'Natural Earth', url: 'https://www.naturalearthdata.com/', licence: 'Public domain' },
  width: WIDTH,
  height: HEIGHT,
  sphere: path({ type: 'Sphere' }),
  countries: shapes
    .map((f) => ({ iso3: iso3(f.properties), name: f.properties.NAME_EN, d: path(fixWinding(f)) }))
    .sort((a, b) => a.iso3.localeCompare(b.iso3)),
  // Per country: continent, UN subregion and World Bank region, as Natural Earth lists them.
  regions: Object.fromEntries(
    names.map((f) => [iso3(f.properties), [f.properties.CONTINENT, f.properties.SUBREGION, f.properties.REGION_WB]]).sort(),
  ),
  // Dutch country names, also for countries too small to draw.
  nl: Object.fromEntries([...names.map((f) => [iso3(f.properties), dutch(f.properties)]), ...EXTRA_NL].sort()),
};

writeFileSync(new URL('../src/data/world-map.json', import.meta.url), JSON.stringify(data) + '\n');
console.log(`world-map.json: ${data.countries.length} shapes, ${Object.keys(data.nl).length} Dutch names`);
