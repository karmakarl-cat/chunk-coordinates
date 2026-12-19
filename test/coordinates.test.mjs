import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { locate, portal } from "../src/coordinates.ts";

test("negative coordinates floor across chunks and regions", () => {
  assert.deepEqual(locate({ x: -0.02, z: -513 }), {
    block: { x: -1, z: -513 },
    chunk: { x: -1, z: -33 },
    blockInChunk: { x: 15, z: 15 },
    region: { x: -1, z: -2 },
    chunkInRegion: { x: 31, z: 31 },
    regionFile: "r.-1.-2.mca",
  });
});

test("positive coordinates wrap at region boundaries", () => {
  assert.deepEqual(locate({ x: 512, z: 511 }).chunkInRegion, { x: 0, z: 31 });
});

test("portal scale works both ways and keeps fractional inputs until the end", () => {
  assert.deepEqual(portal({ x: -121, z: 81 }, "overworld").block, { x: -16, z: 10 });
  assert.deepEqual(portal({ x: -1.5, z: 10.25 }, "nether").block, { x: -12, z: 82 });
});

test("reject nonfinite coordinates and portal results outside the world", () => {
  assert.throws(() => locate({ x: Infinity, z: 0 }), /world limit/);
  assert.throws(() => portal({ x: 4_000_000, z: 0 }, "nether"), /world limit/);
});

test("CLI prints JSON and rejects blank numeric input", () => {
  const valid = spawnSync(process.execPath, ["cli.mjs", "locate", "0", "16"], { encoding: "utf8" });
  assert.equal(valid.status, 0);
  assert.equal(JSON.parse(valid.stdout).chunk.z, 1);
  const invalid = spawnSync(process.execPath, ["cli.mjs", "locate", "", "2"], { encoding: "utf8" });
  assert.equal(invalid.status, 2);
});
