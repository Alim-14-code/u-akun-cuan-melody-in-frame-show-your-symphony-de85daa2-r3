// Local verification for the Melody in Frame R3 entry.
// Runs main.ts and checks /output/entry.png against the competition gate:
// a whole PNG, at most 1 MiB, at most 1024x1024.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";

execFileSync(process.execPath, ["main.ts"], { stdio: "inherit" });

const out = "/output/entry.png";
if (!existsSync(out)) throw new Error("main.ts did not write /output/entry.png");
const bytes = readFileSync(out);
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) throw new Error("not a PNG");
if (statSync(out).size > 1048576) throw new Error("over 1 MiB");
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > 1024 || height > 1024) throw new Error(`${width}x${height} over 1024x1024`);
console.log(`OK: /output/entry.png ${width}x${height}, ${bytes.length} bytes`);
