import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { html } from './essay.js';

// Reads a text file from the project root and fills in the {placeholders} with live values.
// A line such as <!-- chain --> marks where the page puts its own content.
// Returns the title and the text parts between those markers.
export function loadText(file, values) {
  const md = readFileSync(join(process.cwd(), file), 'utf8').replace(/\{(\w+)\}/g, (match, key) => {
    if (!(key in values)) throw new Error(`${file}: unknown placeholder ${match}`);
    return values[key];
  });
  const title = md.match(/^# (.+)$/m)[1];
  const parts = md
    .replace(/^# .+$/m, '')
    .split(/^<!-- \w+ -->$/m)
    .map(html);
  return { title, parts };
}
