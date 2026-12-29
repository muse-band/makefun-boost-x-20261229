// Boost X entry program (Node 22, standard library only).
// The scored entry is the four quote posts listed in POSTS.json; this
// program only copies that list to the output directory, byte for byte,
// and exits 0. It runs twice in the grader and must be deterministic.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
