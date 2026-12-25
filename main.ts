const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = 'Mix 1 drained 5-oz can of tuna with 1/2 cup cottage cheese, 1 tsp hot sauce, cracked pepper and a squeeze of lemon. Crush 5 saltines on top for crunch. ~35g protein, 3 min.';
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry + '\n', 'utf8');
