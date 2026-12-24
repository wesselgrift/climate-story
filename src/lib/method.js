import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { html } from './essay.js';

const FILES = { en: 'method.md', nl: 'method.nl.md' };
const MARKER = '<!-- chain -->';

// Reads the method text and fills in the {placeholders} with live values.
export function loadMethod(lang, values) {
  const md = readFileSync(join(process.cwd(), FILES[lang]), 'utf8').replace(/\{(\w+)\}/g, (match, key) => {
    if (!(key in values)) throw new Error(`${FILES[lang]}: unknown placeholder ${match}`);
    return values[key];
  });
  if (!md.includes(MARKER)) throw new Error(`${FILES[lang]} has no ${MARKER}`);
  const title = md.match(/^# (.+)$/m)[1];
  const [before, after] = md.replace(/^# .+$/m, '').split(MARKER);
  return { title, before: html(before), after: html(after) };
}
