import { locate, portal } from "./src/coordinates.ts";

function coordinate(raw) {
  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw ?? "")) {
    throw new Error("Expected decimal X and Z coordinates.");
  }
  return Number(raw);
}

const [mode, first, second, third, ...extra] = process.argv.slice(2);
try {
  let result;
  if (mode === "locate" && third === undefined) {
    result = locate({ x: coordinate(first), z: coordinate(second) });
  } else if (mode === "portal" && ["overworld", "nether"].includes(first) && !extra.length) {
    result = portal({ x: coordinate(second), z: coordinate(third) }, first);
  } else {
    throw new Error("Usage: node cli.mjs locate X Z | portal overworld|nether X Z");
  }
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
