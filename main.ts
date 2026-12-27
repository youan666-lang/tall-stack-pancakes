// One line, one stack. Ratio, both leaveners with their acid, the rest,
// the heat, the bubble cue and the brown-butter trick, inside 200 chars.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe =
  'Whisk 2 cups flour, 2 tsp baking powder, 1/2 tsp soda into 1 1/2 cups buttermilk, 2 eggs; rest 10 minutes, fry ladles on medium-low till bubbles pop, edges set, flip once, finish with brown butter.';

if (recipe.includes('\n')) throw new Error('one line means one line');
if (recipe.length > 200) throw new Error(`recipe runs ${recipe.length} characters; the gate allows 200`);
for (const needed of ['buttermilk', 'rest 10', 'medium-low', 'bubbles pop', 'flip once', 'brown butter']) {
  if (!recipe.includes(needed)) throw new Error(`the stack is missing its ${needed}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe + '\n', 'utf8');
console.log(`${recipe.length}/200 characters`);
console.log(recipe);
