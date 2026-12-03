import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

function loadJoke(scriptDir: string): string {
  const text = readFileSync(join(scriptDir, "joke.txt"), "utf8").trim();
  if (text.length === 0 || text.length > 200) {
    throw new Error("joke must be 1-200 characters");
  }
  return text;
}

const here = dirname(fileURLToPath(import.meta.url));
const joke = loadJoke(here);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");
