// Factory check: every ticket in docs/tickets/ has both stages and a ## Questions section,
// and BOARD.md has a row for it with the same stages. Run: npm run check:tickets
import { readdir, readFile } from 'node:fs/promises';

const dir = 'docs/tickets';
const board = await readFile(`${dir}/BOARD.md`, 'utf8');
const errors = [];
const files = (await readdir(dir)).filter(f => f.endsWith('.md') && f !== 'BOARD.md');

for (const f of files) {
  const id = f.replace(/\.md$/, '');
  const text = await readFile(`${dir}/${f}`, 'utf8');
  const h = text.match(/built \*\*(yes|no)\*\* · accepted \*\*(yes|no)\*\*/);
  if (!h) { errors.push(`${f}: header must say "built **yes|no** · accepted **yes|no**"`); continue; }
  if (!/^## Questions\s*$/m.test(text)) errors.push(`${f}: missing a "## Questions" section`);
  const row = board.split('\n').find(l => l.includes(`[\`${id}\`]`));
  if (!row) { errors.push(`BOARD.md: no row for ${id}`); continue; }
  const cells = row.split('|').map(c => c.replace(/\*/g, '').trim());
  if (cells[3] !== h[1] || cells[4] !== h[2]) {
    errors.push(`BOARD.md: row for ${id} says built ${cells[3]} / accepted ${cells[4]}, ticket says built ${h[1]} / accepted ${h[2]}`);
  }
}
for (const m of board.matchAll(/\[`([^`]+)`\]\(\.\/([^)]+)\)/g)) {
  if (!files.includes(m[2])) errors.push(`BOARD.md: row for ${m[1]} links to missing ${m[2]}`);
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`check-tickets: ${files.length} tickets OK`);
