import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';

// Section headings in essay.md that get special treatment.
const SPECIAL = {
  en: {
    file: 'essay.md',
    effects: 'Effects over time',
    policies: ['Six EU policies that deserve doubt', 'Six EU policies that deserve praise'],
  },
  nl: {
    file: 'essay.nl.md',
    effects: 'Effecten door de tijd',
    policies: ['Zes EU-maatregelen die twijfel verdienen', 'Zes EU-maatregelen die lof verdienen'],
  },
};
// The slider takes the place of the effects table, or of this marker.
const TABLE_LINE = /^(\||<!-- effects-table -->)/;

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Wide tables scroll sideways on a phone.
export const html = (md) =>
  marked
    .parse(md)
    .replace(/<table>/g, '<div class="table-scroll"><table>')
    .replace(/<\/table>/g, '</table></div>');

// A policy is a paragraph that starts with "**Title.**\" on its own line.
const policy = (paragraph) => {
  const m = paragraph.match(/^\*\*(.+?)\*\*\\\n([\s\S]+)$/);
  return m
    ? `<details class="policy"><summary>${marked.parseInline(m[1])}</summary>${html(m[2])}</details>`
    : html(paragraph);
};

export function loadEssay(lang) {
  const { file, effects, policies } = SPECIAL[lang];
  const md = readFileSync(join(process.cwd(), file), 'utf8');
  const [head, ...chunks] = md.split(/\n## /);
  const title = head.match(/^# (.+)$/m)[1];
  const intro = html(head.replace(/^# .+$/m, ''));

  const sections = chunks.map((chunk) => {
    const lineEnd = chunk.indexOf('\n');
    const heading = chunk.slice(0, lineEnd).trim();
    const body = chunk.slice(lineEnd + 1);
    const section = { heading, id: slug(heading) };

    if (heading === effects) {
      // The slider replaces the markdown table. The text around it stays.
      const lines = body.split('\n');
      const first = lines.findIndex((l) => TABLE_LINE.test(l));
      const last = lines.findLastIndex((l) => TABLE_LINE.test(l));
      section.effects = true;
      section.before = html(lines.slice(0, first).join('\n'));
      section.after = html(lines.slice(last + 1).join('\n'));
    } else if (policies.includes(heading)) {
      section.html = body.trim().split(/\n\s*\n/).map(policy).join('\n');
    } else {
      section.html = html(body);
    }
    return section;
  });

  for (const name of [effects, ...policies]) {
    if (!sections.some((s) => s.heading === name)) {
      throw new Error(`${file} has no section "${name}"`);
    }
  }
  const tldr = html(readFileSync(join(process.cwd(), lang === 'nl' ? 'tldr.nl.md' : 'tldr.md'), 'utf8'));
  return { title, intro, tldr, sections };
}
