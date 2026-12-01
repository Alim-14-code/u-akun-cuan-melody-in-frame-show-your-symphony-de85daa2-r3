import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Melody in Frame R3 entrypoint (Node stdlib only).
// Writes the pre-rendered "Your Melody" card to /output/entry.png.
// The card shows Melody No. 734: eight notes E5 C5 E4 G4 C5 G5 D5 A5 with
// their true rhythm (beats 1, 1, 1/2, 1/2, 1/2, 1, 1, 1/2; 1 beat = 0.45 s),
// a gold contour line tracing the tune's rise and fall, two marked phrases,
// and the large Melody No. 734 plaque. Filled head = 1 beat, hollow = 1/2.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = join("/output", "entry.png");

if (!existsSync(source)) {
  throw new Error("entry.png is missing from the repository");
}
mkdirSync("/output", { recursive: true });
copyFileSync(source, target);

const bytes = readFileSync(target);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a whole PNG file");
}
if (bytes.length > 1048576) {
  throw new Error("entry.png exceeds the 1 MiB gate");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
}
console.log(`wrote /output/entry.png (${bytes.length} bytes, ${width}x${height})`);
