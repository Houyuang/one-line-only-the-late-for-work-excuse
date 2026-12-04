// Node 22 runner for this one-line entry. (Runtime: Node.js 22, standard library only.)
//
// The excuse text is not stored in this file. It sits in `entry.txt`,
// in the same directory as this script, and this program's only job
// is to copy that file to standard output exactly as it stands —
// no trimming, no re-encoding, no trailing newline added.

import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_NAME = "entry.txt";

// Anchor the lookup to this script's own directory, so the entry is
// found no matter which folder the process was launched from.
function entryPath() {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  return join(scriptDir, ENTRY_NAME);
}

async function main() {
  let contents;
  try {
    // Read as a Buffer so the bytes pass through untouched.
    contents = await readFile(entryPath());
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    console.error(`failed to read ${ENTRY_NAME}: ${reason}`);
    process.exit(1);
  }
  process.stdout.write(contents);
}

await main();
