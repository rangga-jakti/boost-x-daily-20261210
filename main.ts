// Entry program for the make.fun Boost X Daily bounty, round 20261210 (Node 22, standard library only).
// The posts themselves are the entry: four quote posts on X from @HomuraDahaka, each quoting a different
// @makefunai post from the bounty pool, carrying make.fun or @makefunai plus the play code. This program only
// copies POSTS.json from the repository root to the output directory and exits 0, the same bytes on every run.
// The house reads POSTS.json from the repository and the posts' engagement from X; nothing written here is scored.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry is only valid with one to four posts, so refuse to copy a list
// that is empty, oversized, or malformed instead of handing the house a bad file.
const postsPath = join(BOT_DIR, 'POSTS.json');
const posts = JSON.parse(readFileSync(postsPath, 'utf8'));
if (!Array.isArray(posts.posts) || posts.posts.length < 1 || posts.posts.length > 4) {
  console.error('POSTS.json must name 1 to 4 posts');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
