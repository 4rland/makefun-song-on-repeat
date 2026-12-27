// Entry program for the make.fun "The Song on Repeat in Your Headphones the
// Longest" bounty (Node 22, standard library only). It writes one line — the
// song plus the replay detail — to /output/entry.txt, inside the gate's
// 1-200 character window.
// Run it locally with: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// The song, the lyric, and the pothole that got the replay.
const LINE =
  "The National's 'Slow Show' — the last-verse line 'I dreamed about you for 29 years', " +
  'looped in headphones on the last bus home through one November, replayed at the same pothole ' +
  'every night.';

function buildLine(): string {
  const line = LINE.replace(/\s+/g, ' ').trim();
  // Count code points, not UTF-16 units: the gate reads plain UTF-8 text.
  const chars = [...line].length;
  if (chars < MIN_CHARS) throw new Error('entry line is empty');
  if (chars > MAX_CHARS) throw new Error(`entry line ${chars} chars over ${MAX_CHARS}`);
  if (/[\u0000-\u001f\u007f]/.test(line)) throw new Error('entry line holds a control character');
  return line;
}

mkdirSync(OUT_DIR, { recursive: true });
const line = buildLine();
writeFileSync(join(OUT_DIR, 'entry.txt'), line, 'utf8');
console.log(`wrote ${[...line].length} chars to ${join(OUT_DIR, 'entry.txt')}`);
