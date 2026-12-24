// Rosetta, tongue out, on the scale.
// A shiba inu barista mid-pour, tongue out in concentration, finishing a
// rosetta in the cup while it sits on the brew scale. This program checks
// the bundled JPEG (magic bytes, 1 MiB cap, 1024x1024 frame) and delivers
// it unchanged to the output slot, with a local fallback directory.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const MAX_BYTES = 1_048_576;
const EXPECTED = 1024;

class EntryError extends Error {}

function readFrameDimensions(data: Buffer): [number, number] {
  // JPEG files open with the Start Of Image marker FF D8.
  if (data.length < 2 || data[0] !== 0xff || data[1] !== 0xd8) {
    throw new EntryError("entry.jpg lacks JPEG magic bytes (FF D8)");
  }
  let cursor = 2;
  while (cursor + 9 < data.length) {
    // Skip any fill bytes before the next marker.
    while (cursor < data.length && data[cursor] === 0xff && data[cursor + 1] === 0xff) cursor++;
    if (data[cursor] !== 0xff) throw new EntryError(`expected marker at ${cursor}`);
    const kind = data[cursor + 1];
    if (kind === 0xda) break; // Start Of Scan: headers are over
    if (kind === 0xd9) break; // End Of Image
    if (kind === 0x01 || (kind >= 0xd0 && kind <= 0xd8)) {
      cursor += 2;
      continue;
    }
    const length = data.readUInt16BE(cursor + 2);
    const isFrame =
      kind >= 0xc0 && kind <= 0xcf && kind !== 0xc4 && kind !== 0xc8 && kind !== 0xcc;
    if (isFrame) {
      // SOF payload: precision(1), height(2), width(2), components(1)...
      return [data.readUInt16BE(cursor + 7), data.readUInt16BE(cursor + 5)];
    }
    cursor += 2 + length;
  }
  throw new EntryError("no Start Of Frame marker found in entry.jpg");
}

function main(): void {
  const bytes = readFileSync(resolve(ROOT, "entry.jpg"));
  if (bytes.length > MAX_BYTES) {
    throw new EntryError(`entry.jpg is ${bytes.length} bytes; limit is ${MAX_BYTES}`);
  }
  const [width, height] = readFrameDimensions(bytes);
  if (width !== EXPECTED || height !== EXPECTED) {
    throw new EntryError(`frame is ${width}x${height}; need ${EXPECTED}x${EXPECTED}`);
  }
  const targets = ["/output/entry.png", resolve(ROOT, "output", "entry.png")];
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, bytes);
      console.log(
        `Rosetta, tongue out, on the scale: ${width}x${height}, ${bytes.length} bytes -> ${target}`,
      );
      return;
    } catch {
      // try the next destination
    }
  }
  throw new EntryError("could not write entry.png to /output or ./output");
}

try {
  main();
} catch (error) {
  console.error(`shiba-barista: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
