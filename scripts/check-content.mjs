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

// ---- Method page: same links, placeholders and numbers in both languages ----
const methodEn = read('method.md');
const methodNl = read('method.nl.md');
const placeholders = (text) => (text.match(/\{\w+\}/g) ?? []).sort().join(' ');
if (links(methodEn).join('\n') !== links(methodNl).join('\n')) errors.push('Method page: links differ between en and nl');
if (placeholders(methodEn) !== placeholders(methodNl)) errors.push('Method page: placeholders differ between en and nl');
const methodEnParas = paragraphs(methodEn);
const methodNlParas = paragraphs(methodNl);
if (methodEnParas.length !== methodNlParas.length) {
  errors.push(`Method page: paragraph count differs: en ${methodEnParas.length}, nl ${methodNlParas.length}`);
} else {
  methodEnParas.forEach((p, i) => {
    if (numbers(p) !== numbers(methodNlParas[i])) errors.push(`Method page: numbers differ in paragraph ${i + 1}`);
  });
}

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

if (errors.length) {
  console.error(`Content check failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Content check passed: ${enLinks.length} essay links, ${ids.length} effects, ${hypotheses.length} hypotheses, 2 languages.`);
