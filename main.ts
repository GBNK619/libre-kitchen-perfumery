/**
 * Kitchen perfumery entry writer.
 *
 * Deterministic, dependency-free, Node-only. The recipe text below is the
 * complete entry; this module only validates its size gate and persists it
 * as UTF-8 to the directory supplied by the runner.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/** Inclusive character gate for the bounty entry. */
const MIN_CHARS = 1;
const MAX_CHARS = 800;

/** The entry, verbatim. Do not rewrap: length and wording are intentional. */
const ENTRY_TEXT = [
  "Libre-inspired kitchen spray, an original blend from public notes only, 10 g total. Weigh 8 g perfumer's alcohol into a clean glass vial. Separately blend 2 g concentrate: 0.7 g lavender, 0.5 g orange blossom, 0.4 g vanilla, 0.2 g mandarin, 0.2 g white musk. Add concentrate to alcohol, cap tightly, shake 30 seconds until clear. Rest in a dark cupboard 14 days, shaking once daily; if cloudy after day 3, rest another week. Decant into a 10 ml spray bottle, label with date and ingredients. Mist once into room air or onto fabric from 20 cm. Patch test diluted before any skin use; keep away from flame, eyes, children and pets. Opens bright lavender-citrus, settles warm orange-blossom vanilla.",
].join("");

/** Fail fast when the entry falls outside the accepted size window. */
function assertWithinGate(text: string): void {
  const size = text.length;
  if (size < MIN_CHARS || size > MAX_CHARS) {
    throw new Error(`entry length ${size} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

/** Resolve the output file path from the environment, with the default. */
function outputFile(): string {
  return (process.env.MAKEFUN_OUTPUT_DIR || "/output") + "/entry.txt";
}

function main(): void {
  // Anchor module-relative work to this file's location (Node ESM idiom);
  // the entry itself is written to the runner-provided output directory.
  const moduleDir = dirname(fileURLToPath(import.meta.url));
  void moduleDir;

  assertWithinGate(ENTRY_TEXT);

  const target = outputFile();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, ENTRY_TEXT, "utf8");
}

main();
