// Shiba Barista Latte Art Sprint: one original picture, judged on
// humour, charm, craft and hitting the prompt. entry.jpg
// (1024x1024) is the moment: a Shiba in apron and bow tie, tongue
// out in concentration, pouring a rosetta into a ceramic cup on
// the counter scale while the espresso machine steams behind. The
// gate takes a whole PNG or JPEG at /output/entry.png, so this
// program validates the shipped JPEG (magic bytes, size cap,
// frame dimensions) and copies its bytes there unchanged. The
// picture was generated for this entry and checked by eye first.
// Revised in a fresh session; the rosetta pour stays the hero.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");
const bytes = readFileSync(source);

const wholeJpeg =
  bytes.length > 4 &&
  bytes[0] === 0xff && bytes[1] === 0xd8 &&
  bytes[bytes.length - 2] === 0xff && bytes[bytes.length - 1] === 0xd9;
if (!wholeJpeg) throw new Error(`entry.jpg is not a whole JPEG (${bytes.length} bytes)`);
if (bytes.length > 1_048_576) {
  throw new Error(`entry.jpg is ${bytes.length} bytes, over the 1 MiB gate cap`);
}

function jpegSize(buf: Buffer): { width: number; height: number } {
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) break;
    const marker = buf[i + 1];
    const length = buf.readUInt16BE(i + 2);
    const isFrame = marker >= 0xc0 && marker <= 0xcf &&
      marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isFrame) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + length;
  }
  throw new Error("entry.jpg has no JPEG start-of-frame segment");
}

const { width, height } = jpegSize(bytes);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.jpg is ${width}x${height}, not the gate's 1024x1024`);
}

let dest = "/output/entry.png";
try {
  mkdirSync("/output", { recursive: true });
  copyFileSync(source, dest);
} catch {
  dest = join(process.cwd(), "output", "entry.png");
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(source, dest);
}
console.log(`shiba barista (${width}x${height} JPEG, ${bytes.length} bytes) -> ${dest}`);
