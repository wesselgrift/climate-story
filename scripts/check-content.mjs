// Checks that the English and Dutch content still match.
// Run with: npm run check
import { readFileSync } from 'node:fs';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const errors = [];

// ---- Essay: same links in the same order, same numbers per paragraph ----
const isEffectsRow = (line) => /^\| (When|---|By \d{4}|Over centuries|200 to 2,000 years) /.test(line);
const en = read('essay.md').split('\n').filter((l) => !isEffectsRow(l)).join('\n');
const nl = read('essay.nl.md').replace('<!-- effects-table -->\n', '');

const links = (text) => [...text.matchAll(/\]\((https?:[^)]+)\)/g)].map((m) => m[1]);
const enLinks = links(en);
const nlLinks = links(nl);
if (enLinks.join('\n') !== nlLinks.join('\n')) {
  const at = enLinks.findIndex((u, i) => u !== nlLinks[i]);
  errors.push(`Essay links differ (en ${enLinks.length}, nl ${nlLinks.length}). First difference: ${enLinks[at]} | ${nlLinks[at]}`);
}

// ---- TL;DR: same number of points in both languages ----
const points = (file) => read(file).split('\n').filter((l) => l.startsWith('- ')).length;
if (points('tldr.md') !== points('tldr.nl.md')) errors.push('tldr.md and tldr.nl.md have a different number of points.');

// "CO2" and decades such as "1950s" are words, not numbers to compare.
const numbers = (text) =>
  (text.replace(/\]\([^)]+\)/g, ']').replace(/CO2/g, '').replace(/\d{4}s\b/g, '').match(/\d[\d.,]*\d|\d/g) ?? [])
    .map((n) => n.replace(/[.,]/g, ''))
    .sort()
    .join(' ');
const paragraphs = (text) => text.split(/\n\s*\n/).filter((p) => p.trim());
const enParas = paragraphs(en);
const nlParas = paragraphs(nl);
if (enParas.length !== nlParas.length) {
  errors.push(`Essay paragraph count differs: en ${enParas.length}, nl ${nlParas.length}`);
} else {
  enParas.forEach((p, i) => {
    if (numbers(p) !== numbers(nlParas[i])) {
      errors.push(`Numbers differ in paragraph ${i + 1}: en [${numbers(p)}] nl [${numbers(nlParas[i])}]\n  ${nlParas[i].slice(0, 80)}`);
    }
  });
}

// ---- Effects: every effect on a stop, every effect translated, same numbers ----
const data = JSON.parse(read('effects.json'));
const tr = JSON.parse(read('effects.nl.json'));
const ids = data.effects.map((e) => e.id);
const onStops = data.stops.flatMap((s) => s.effects);
for (const id of ids) if (!onStops.includes(id)) errors.push(`Effect ${id} is on no stop`);
for (const id of onStops) if (!ids.includes(id)) errors.push(`Stop lists unknown effect ${id}`);
for (const id of Object.keys(tr.effects)) if (!ids.includes(id)) errors.push(`effects.nl.json has unknown effect ${id}`);

for (const e of data.effects) {
  const t = tr.effects[e.id];
  if (!t) {
    errors.push(`Effect ${e.id} has no Dutch text`);
    continue;
  }
  if (!e.sources.length) errors.push(`Effect ${e.id} has no source`);
  if (!data.certaintyLevels.includes(e.certainty)) errors.push(`Effect ${e.id} has unknown certainty "${e.certainty}"`);
  for (const field of ['when', 'effect', 'where', 'certaintyNote', 'scenarioText']) {
    if ((e[field] == null) !== (t[field] == null)) errors.push(`Effect ${e.id}: ${field} is missing in one language`);
    else if (e[field] != null && numbers(e[field]) !== numbers(t[field])) {
      errors.push(`Effect ${e.id}: numbers differ in ${field}`);
    }
  }
}

// ---- Changelog: both languages, same number of lines ----
for (const entry of JSON.parse(read('changelog.json'))) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) errors.push(`Changelog date is not YYYY-MM-DD: ${entry.date}`);
  if (!entry.en?.length || entry.en.length !== entry.nl?.length) errors.push(`Changelog ${entry.date}: en and nl differ`);
}

// ---- Method and map pages: same links, placeholders and numbers in both languages ----
const placeholders = (text) => (text.match(/\{\w+\}/g) ?? []).sort().join(' ');
for (const [label, enFile, nlFile] of [
  ['Method page', 'method.md', 'method.nl.md'],
  ['Map page', 'map.md', 'map.nl.md'],
]) {
  const en = read(enFile);
  const nl = read(nlFile);
  if (links(en).join('\n') !== links(nl).join('\n')) errors.push(`${label}: links differ between en and nl`);
  if (placeholders(en) !== placeholders(nl)) errors.push(`${label}: placeholders differ between en and nl`);
  const enParas = paragraphs(en);
  const nlParas = paragraphs(nl);
  if (enParas.length !== nlParas.length) {
    errors.push(`${label}: paragraph count differs: en ${enParas.length}, nl ${nlParas.length}`);
  } else {
    enParas.forEach((p, i) => {
      if (numbers(p) !== numbers(nlParas[i])) errors.push(`${label}: numbers differ in paragraph ${i + 1}`);
    });
  }
}

// ---- Emissions: the parts add up to the world, and every country has a region ----
const emissions = JSON.parse(read('emissions.json'));
const partsShare = [...emissions.regions, ...emissions.other].reduce((sum, r) => sum + r.share, 0);
if (Math.abs(partsShare - 100) > 0.5) errors.push(`Emissions: regions add up to ${partsShare.toFixed(2)}% of the world, not 100%`);
const regionNames = emissions.regions.map((r) => r.name);
for (const c of emissions.countries) {
  if (!regionNames.includes(c.region)) errors.push(`Emissions: ${c.name} has unknown region "${c.region}"`);
  if (c.co2 == null) errors.push(`Emissions: ${c.name} has no CO2 value`);
}
if (new Set(emissions.countries.map((c) => c.iso3)).size !== emissions.countries.length) errors.push('Emissions: a country code appears twice');

// ---- Hypotheses: every one translated, same numbers. Needs `npm run export` first. ----
const research = JSON.parse(read('src/data/research.json'));
const researchNl = JSON.parse(read('research.nl.json'));
const hypotheses = research.groups.flatMap((g) => g.hypotheses);
for (const g of research.groups) if (!researchNl.groups[g.title]) errors.push(`Group "${g.title}" has no Dutch title`);
for (const key of Object.keys(researchNl.hypotheses)) {
  if (!hypotheses.some((h) => String(h.number) === key)) errors.push(`research.nl.json has unknown hypothesis ${key}`);
}
for (const h of hypotheses) {
  const t = researchNl.hypotheses[h.number];
  if (!t) {
    errors.push(`Hypothesis ${h.number} has no Dutch text`);
    continue;
  }
  for (const field of ['text', 'test', 'conclude', 'cannot']) {
    if (!t[field]) errors.push(`Hypothesis ${h.number}: Dutch ${field} is missing`);
    else if (numbers(h[field]) !== numbers(t[field])) errors.push(`Hypothesis ${h.number}: numbers differ in ${field}`);
  }
  if (!h.sources.length) errors.push(`Hypothesis ${h.number} has no source`);
  for (const source of h.sources) if (!source.url) errors.push(`Hypothesis ${h.number}: source "${source.title}" has no link`);
}

// ---- Measures: every policy list on the page has its file ----
const measures = JSON.parse(read('measures.json'));
const policyLists = JSON.parse(read('src/data/policies.json'));
for (const [code, m] of Object.entries(measures.countries)) {
  if (m.policies && policyLists[code]?.length !== m.policies.total) errors.push(`Measures: policy list of ${code} does not match its count`);
}
if (policyLists.EUE?.length !== measures.eu.total) errors.push('Measures: the EU policy list does not match its count');

// ---- Effects per place: known effects, both languages, same numbers ----
const effectPlaces = JSON.parse(read('effect-places.json'));
for (const entry of effectPlaces.effects) {
  if (!ids.includes(entry.id)) errors.push(`effect-places.json: unknown effect ${entry.id}`);
  for (const place of entry.places) {
    for (const key of ['en', 'nl']) {
      if (!place[key] || !place.label?.[key]) errors.push(`effect-places.json: ${entry.id} misses ${key} text`);
    }
    if (numbers(place.en ?? '') !== numbers(place.nl ?? '')) errors.push(`effect-places.json: numbers differ for ${entry.id}, ${place.label?.en}`);
    if (place.values && place.match.countries?.some((code) => !place.values[code])) errors.push(`effect-places.json: ${entry.id} misses a value`);
  }
}

if (errors.length) {
  console.error(`Content check failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Content check passed: ${enLinks.length} essay links, ${ids.length} effects, ${hypotheses.length} hypotheses, 2 languages.`);
