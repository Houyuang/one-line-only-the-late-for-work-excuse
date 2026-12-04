// Prints this entry exactly as it is stored on disk.
//
// The excuse itself lives in a plain text file placed beside this
// script. Keeping the wording there, rather than embedding it in
// code, means the output can never drift away from the submitted
// text: whatever bytes the file holds are what the reader sees.

const ENTRY_FILE_NAME = "entry.txt";

// Turn the location of this module into the location of its neighbour.
function neighbouringEntryUrl(): URL {
  return new URL(`./${ENTRY_FILE_NAME}`, import.meta.url);
}

// Fetch the raw bytes so nothing gets re-encoded or trimmed on the way out.
async function readEntryBytes(): Promise<Uint8Array> {
  const location = neighbouringEntryUrl();
  return await Deno.readFile(location);
}

async function run(): Promise<void> {
  let payload: Uint8Array;
  try {
    payload = await readEntryBytes();
  } catch (problem) {
    const detail = problem instanceof Error ? problem.message : String(problem);
    console.error(`could not read the entry file ${ENTRY_FILE_NAME} (${detail}); nothing was printed, exiting with status 1`);
    Deno.exit(1);
  }
  // Write the bytes untouched; no extra newline is added by this program.
  await Deno.stdout.write(payload);
}

if (import.meta.main) {
  await run();
}
