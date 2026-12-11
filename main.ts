// Entry program for the make.fun Boost X Daily bounty, round 20261210 (Node 22, standard library only).
// The posts themselves are the entry: four quote posts on X from @HomuraDahaka, each quoting a different
// @makefunai post from the bounty pool, carrying make.fun or @makefunai plus the play code. This program only
// copies POSTS.json from the repository root to the output directory and exits 0, the same bytes on every run.
// The house reads POSTS.json from the repository and the posts' engagement from X; nothing written here is scored.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
