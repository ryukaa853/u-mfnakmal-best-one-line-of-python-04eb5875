// Best One Line of Python — entry program (Node 22, stdlib only).
//
// The one-liner in one breath: a word-frequency counter that reads stdin
// and prints each word with its count, sorted alphabetically:
//
//   print('\n'.join(f'{w}: {c}' for w, c in sorted(__import__('collections').Counter(open(0).read().split()).items())))
//
// Chosen over two other candidates because it does a real job a reader
// could put to work (wordfreq on any piped text — logs, prose, a word
// list), the trick is a genuine insight (collections.Counter reached
// through __import__ so no import statement is needed, open(0) as stdin),
// and every character earns its place. Rejected: the primes-to-100
// comprehension "print([x for x in range(2,100) if all(x%y for y in
// range(2,int(x**.5)+1))])" (a well-known snippet, a stunt more than a
// tool) and "print(*dict.fromkeys(open(0).read().split()))" (dedupe
// preserving order — a real job, but too small an idea and no surprise).
// Verified: the line runs as written under python3 (see the local check
// below); feeding it "the cat the dog the" prints "cat: 1", "dog: 1",
// "the: 3".
// main.ts writes exactly that single line to /output/entry.txt.
//
// Local check (outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//   echo "the cat the dog the" | python3 -c "$(cat out/entry.txt)"
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const LINE = `print('\\n'.join(f'{w}: {c}' for w, c in sorted(__import__('collections').Counter(open(0).read().split()).items())))`;

// The sealed scorer takes 1-500 characters of non-whitespace on exactly
// one line. Check the line before writing so a bad line fails here,
// loudly, instead of scoring zero in silence.
function checkLine(line: string): void {
  if (line.length > 500) {
    throw new Error(`python line is ${line.length} chars, over the 500-char limit`);
  }
  if (line.length < 1 || line.trim().length === 0) {
    throw new Error('python line must not be empty or whitespace-only');
  }
  if (/\r|\n|\t/.test(line)) {
    throw new Error('python line must be exactly one line (no newline or tab)');
  }
  if (line !== line.trim()) {
    throw new Error('python line must not start or end with a space');
  }
  if (line.includes('  ')) {
    throw new Error('python line must not contain a double space');
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const dest = `${outDir}/entry.txt`;
writeFileSync(dest, LINE, 'utf8');

// Read it back and compare: a truncated or altered write must fail here,
// not arrive at the judge as a different line.
const landed = readFileSync(dest, 'utf8');
if (landed !== LINE) {
  throw new Error(
    `entry.txt came back different: wrote ${JSON.stringify(LINE)}, read ${JSON.stringify(landed)}`,
  );
}
console.log(`wrote ${dest} (${LINE.length} chars, ${LINE.split(' ').length} words)`);
