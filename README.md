# Chunk Coordinates

Find the chunk and Anvil region for any Minecraft Java Edition X/Z position. Calculate the target coordinates to use when planning a Nether route.

## Usage

Requires Node.js 24 or later. The CLI has no runtime dependencies.

~~~sh
node cli.mjs locate -17 511
node cli.mjs portal overworld -121 81
npm ci
npm run check
npm test
~~~

The JSON report includes the block, chunk, local block position, region file, and local chunk position. Negative values use floor division, so block X -1 belongs to chunk -1 at local position 15.

The portal command applies the 8:1 coordinate scale and reports the target block. Actual portal linking depends on the game, its world border, and nearby portals. The CLI supports the usual horizontal coordinate range of ±29,999,984 blocks.
