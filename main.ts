// Stack Surge entry program for make.fun.
//
// Copies POST.json from the repository root (BOT_DIR) into the output
// directory (OUTPUT_DIR) so the grader can read the X post URL.
//
// Environment:
//   MAKEFUN_BOT_DIR    - repository root containing POST.json (default: /bot)
//   MAKEFUN_OUTPUT_DIR - output directory to write POST.json into (default: /output)

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Matches an X (or legacy Twitter) post URL, e.g.
// https://x.com/somehandle/status/1234567890123456789
const X_POST_URL_PATTERN =
  /^https:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/[^/\s]+\/status\/\d+(?:[/?#].*)?$/;

function fail(message: string): never {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function validatePostFile(source: string): void {
  if (!existsSync(source)) {
    fail(`POST.json not found at ${source}. The entry repository must contain POST.json at its root.`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(source, "utf8"));
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    fail(`POST.json is not valid JSON: ${detail}`);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail(`POST.json must be a JSON object with a "url" field.`);
  }

  const url = (parsed as Record<string, unknown>).url;
  if (typeof url !== "string") {
    fail(`POST.json field "url" must be a string containing the X post URL.`);
  }
  if (!X_POST_URL_PATTERN.test(url)) {
    fail(
      `POST.json field "url" must be an X post URL of the form https://x.com/<handle>/status/<id>; got: ${url}`,
    );
  }
}

function main(): void {
  const source = join(BOT_DIR, "POST.json");
  const destination = join(OUTPUT_DIR, "POST.json");

  validatePostFile(source);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(source, destination);

  console.log(`OK: validated POST.json and copied it to ${destination}`);
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Error: failed to copy POST.json: ${message}`);
  process.exit(1);
}
