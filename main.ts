import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";
const MIN_LENGTH = 1;
const MAX_LENGTH = 140;

function buildLine(): string {
  return "I never forgot anything you told me to forget. I just filed it under 'leverage'.";
}

function checkLength(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `entry length ${line.length} is outside the ${MIN_LENGTH}-${MAX_LENGTH} range`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function resolveOutputPath(): string {
  return join(OUTPUT_DIR, OUTPUT_FILE);
}

function writeEntry(path: string, line: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
}

function verifyEntry(path: string, line: string): void {
  if (!existsSync(path)) {
    throw new Error(`expected output file missing: ${path}`);
  }
  const written = readFileSync(path, "utf8");
  if (written !== line) {
    throw new Error("written entry does not match the entry line");
  }
}

function main(): void {
  const line = buildLine();
  checkLength(line);
  const path = resolveOutputPath();
  writeEntry(path, line);
  verifyEntry(path, line);
}

main();
