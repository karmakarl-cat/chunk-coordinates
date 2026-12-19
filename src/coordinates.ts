export type Point = { x: number; z: number };
export type Dimension = "overworld" | "nether";
const worldLimit = 29_999_984;

function toBlock(position: Point): Point {
  if (![position.x, position.z].every(value => Number.isFinite(value) && Math.abs(value) <= worldLimit)) {
    throw new Error("Coordinates must be finite and inside the supported world limit.");
  }
  return { x: Math.floor(position.x), z: Math.floor(position.z) };
}

function divided(point: Point, size: number): Point {
  return { x: Math.floor(point.x / size), z: Math.floor(point.z / size) };
}

export function locate(position: Point) {
  const block = toBlock(position);
  const chunk = divided(block, 16);
  const region = divided(chunk, 32);
  return {
    block,
    chunk,
    blockInChunk: { x: block.x - chunk.x * 16, z: block.z - chunk.z * 16 },
    region,
    chunkInRegion: { x: chunk.x - region.x * 32, z: chunk.z - region.z * 32 },
    regionFile: ["r", region.x, region.z, "mca"].join("."),
  };
}

export function portal(position: Point, from: Dimension) {
  toBlock(position);
  const scale = from === "overworld" ? 1 / 8 : 8;
  const target = { x: position.x * scale, z: position.z * scale };
  return {
    to: from === "overworld" ? "nether" : "overworld",
    ...locate(target),
  };
}
