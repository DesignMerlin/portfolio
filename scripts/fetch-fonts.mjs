// Fetches Cabinet Grotesk (the headings' typeface) from Fontshare before dev and build.
// Its licence (ITF Free Font License) allows self-hosting it on this site, but not redistributing the file,
// and this repository is public, so the file is gitignored and fetched instead of committed. next/font/local
// then serves it from the site's own domain, like any self-hosted font. Run it directly: node scripts/fetch-fonts.mjs
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { inflateRawSync } from "node:zlib";

// Static weights: the same size as the variable file, and immune to engines that drop font variations
// (The .otf is for the share image: next/og can't read woff2)
const wanted = ["CabinetGrotesk-Medium.woff2", "CabinetGrotesk-Bold.woff2", "CabinetGrotesk-Bold.otf"];
const missing = wanted.filter((w) => !existsSync(`app/fonts/${w}`));
if (!missing.length) process.exit(0);

const res = await fetch("https://api.fontshare.com/v2/fonts/download/cabinet-grotesk");
if (!res.ok) {
  console.error(`fetch-fonts: Fontshare answered ${res.status}; Cabinet Grotesk is needed for the headings`);
  process.exit(1);
}
const zip = Buffer.from(await res.arrayBuffer());

// Find the files in the zip through its central directory (no unzip dependency needed)
const eocd = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
let p = zip.readUInt32LE(eocd + 16);
const count = zip.readUInt16LE(eocd + 10);
mkdirSync("app/fonts", { recursive: true });
for (let i = 0; i < count; i++) {
  const method = zip.readUInt16LE(p + 10);
  const size = zip.readUInt32LE(p + 20);
  const nameLen = zip.readUInt16LE(p + 28);
  const extraLen = zip.readUInt16LE(p + 30);
  const commentLen = zip.readUInt16LE(p + 32);
  const local = zip.readUInt32LE(p + 42);
  const name = zip.toString("utf8", p + 46, p + 46 + nameLen);
  const hit = missing.find((w) => name.endsWith(`/WEB/fonts/${w}`) || name.endsWith(`/OTF/${w}`));
  if (hit) {
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    const data = zip.subarray(start, start + size);
    writeFileSync(`app/fonts/${hit}`, method === 8 ? inflateRawSync(data) : data);
    console.log("fetch-fonts: wrote", `app/fonts/${hit}`);
    missing.splice(missing.indexOf(hit), 1);
  }
  p += 46 + nameLen + extraLen + commentLen;
}
if (missing.length) {
  console.error(`fetch-fonts: ${missing.join(", ")} wasn't in Fontshare's download`);
  process.exit(1);
}
