// Contact sheet of a plate (or of the final frames): every Nth frame, small, in a grid. For checking by eye.
//   node scripts/launch-film/sheet.mjs .launch-film/plates/hero sheet.jpg [every=15]
import fs from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

// sharp comes with Next (it isn't a direct dependency), so it's found through Next's own install
const nextReq = createRequire(createRequire(import.meta.url).resolve("next/package.json"));
const { default: sharp } = await import(pathToFileURL(nextReq.resolve("sharp")).href);

const [dir, out, every = "15"] = process.argv.slice(2);
const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".jpg"))
  .sort()
  .filter((_, i) => i % Number(every) === 0);
const W = 384;
const H = 216;
const cols = 4;
const tiles = await Promise.all(files.map((f) => sharp(`${dir}/${f}`).resize(W, H, { fit: "cover" }).toBuffer()));
await sharp({ create: { width: cols * (W + 4), height: Math.ceil(tiles.length / cols) * (H + 4), channels: 3, background: "#f0f" } })
  .composite(tiles.map((b, i) => ({ input: b, left: (i % cols) * (W + 4), top: Math.floor(i / cols) * (H + 4) })))
  .jpeg({ quality: 80 })
  .toFile(out);
console.log(files.length, "tiles");
