import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const publicDir = join(scriptDir, '..', 'public');
const sizes = [16, 32, 48, 256];

const images = sizes.map((size) => {
  const filePath = join(publicDir, `favicon-${size}x${size}.png`);
  const data = readFileSync(filePath);
  return { size, data };
});

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(images.length, 4);

const entries = [];
const imageData = [];
let offset = 6 + images.length * 16;

for (const image of images) {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(image.size === 256 ? 0 : image.size, 0);
  entry.writeUInt8(image.size === 256 ? 0 : image.size, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(image.data.length, 8);
  entry.writeUInt32LE(offset, 12);
  entries.push(entry);
  imageData.push(image.data);
  offset += image.data.length;
}

writeFileSync(join(publicDir, 'favicon.ico'), Buffer.concat([header, ...entries, ...imageData]));
