const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const recipe = [
  'Mix 1 drained 5-oz can of tuna with 1/2 cup cottage cheese, 1 tsp hot sauce, cracked pepper and a squeeze of lemon.',
  'Crush 5 saltines on top for a salty crunch.',
  '~35g protein, 3 min.',
].join(' ');

const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), recipe + '\n', 'utf8');
