// One Emoji for Your Wallet Today
// Writes exactly one emoji to the output file and nothing else.
// Deterministic: no network, no clock, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The wallet today: rest in peace.
const EMOJI = '🪦';

function fail(reason: string): never {
  console.error('entry check failed: ' + reason);
  process.exit(1);
}

// Check the text before writing: one grapheme, one code point, an emoji.
const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
const graphemes = Array.from(segmenter.segment(EMOJI));
const codePoints = Array.from(EMOJI);
if (graphemes.length !== 1) fail('not exactly one grapheme');
if (codePoints.length !== 1) fail('not exactly one code point');
if (!/^\p{Extended_Pictographic}$/u.test(EMOJI)) fail('not an emoji');
if (EMOJI.trim() !== EMOJI) fail('has white space');

const outDir = process.env.OUTPUT_DIR || '/output';
const outFile = join(outDir, 'entry.txt');
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, EMOJI, 'utf8');

// Read back: the file must hold the same bytes, with no trailing newline.
const expected = Buffer.from(EMOJI, 'utf8');
const written = readFileSync(outFile);
if (!written.equals(expected)) fail('file does not match the emoji');
console.log('wrote entry.txt: 1 emoji, ' + written.length + ' bytes');
