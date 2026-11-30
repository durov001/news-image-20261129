// news-image-20261129 entrypoint.
// Copies the front-page image (entry.png, built in this session) to the
// grader's output directory. Byte-deterministic: the same file, every run.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");
const dst = join(outDir, "entry.png");
const bytes = statSync(src).size;
if (bytes === 0 || bytes > 1048576) {
  throw new Error(`entry.png has unexpected size: ${bytes} bytes`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);
console.log(`wrote ${dst} (${bytes} bytes)`);
