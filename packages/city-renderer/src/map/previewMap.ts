import type { AnimationDef, TileMapData } from "../engine/types.js";

/** Tile shorthand helper */
const t = (frame: string, elevation = 0, overlays?: string[]) => ({
  frame,
  elevation,
  overlays,
});

/**
 * Hardcoded 12x10 isometric city preview map.
 * A small downtown area with roads, buildings, trees, and a pond.
 */
export const PREVIEW_MAP: TileMapData = {
  cols: 12,
  rows: 10,
  tiles: [
    // Row 0 — top edge, park area
    [
      t("grass"),
      t("grass"),
      t("tree"),
      t("grass"),
      t("grass_dark"),
      t("road"),
      t("grass_dark"),
      t("grass"),
      t("tree"),
      t("grass"),
      t("grass"),
      t("tree"),
    ],
    // Row 1
    [
      t("grass"),
      t("tree"),
      t("grass"),
      t("grass"),
      t("grass"),
      t("road"),
      t("grass"),
      t("grass"),
      t("grass"),
      t("grass_dark"),
      t("grass"),
      t("grass"),
    ],
    // Row 2 — road crossing
    [
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
    ],
    // Row 3 — buildings north
    [
      t("grass"),
      t("grass"),
      t("building_small", 1),
      t("grass"),
      t("grass"),
      t("road"),
      t("building_medium", 2),
      t("grass"),
      t("grass"),
      t("building_small", 1),
      t("grass"),
      t("grass"),
    ],
    // Row 4
    [
      t("grass"),
      t("building_medium", 2),
      t("grass"),
      t("grass"),
      t("grass"),
      t("road"),
      t("grass"),
      t("grass"),
      t("building_tall", 3),
      t("grass"),
      t("grass"),
      t("grass"),
    ],
    // Row 5 — main road
    [
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
      t("road"),
    ],
    // Row 6 — buildings south
    [
      t("grass"),
      t("grass"),
      t("grass"),
      t("building_tall", 3),
      t("grass"),
      t("road"),
      t("grass"),
      t("building_small", 1),
      t("grass"),
      t("grass"),
      t("tree"),
      t("grass"),
    ],
    // Row 7
    [
      t("grass_dark"),
      t("grass"),
      t("building_small", 1),
      t("grass"),
      t("grass"),
      t("road"),
      t("grass"),
      t("grass"),
      t("grass"),
      t("building_medium", 2),
      t("grass"),
      t("grass"),
    ],
    // Row 8 — waterfront
    [
      t("sand"),
      t("sand"),
      t("sand"),
      t("grass"),
      t("grass"),
      t("road"),
      t("grass"),
      t("grass"),
      t("sand"),
      t("sand"),
      t("sand"),
      t("sand"),
    ],
    // Row 9 — water
    [
      t("water"),
      t("water"),
      t("water"),
      t("water"),
      t("sand"),
      t("road"),
      t("sand"),
      t("water"),
      t("water"),
      t("water"),
      t("water"),
      t("water"),
    ],
  ],
};

/**
 * Ambient animations placed on the preview map.
 */
export const PREVIEW_ANIMATIONS: AnimationDef[] = [
  // Walking characters
  {
    frames: ["character_walk_0", "character_walk_1", "character_walk_2", "character_walk_3"],
    speed: 200,
    col: 5,
    row: 3,
    offsetX: 8,
    offsetY: -4,
  },
  {
    frames: ["character_walk_0", "character_walk_1", "character_walk_2", "character_walk_3"],
    speed: 250,
    col: 5,
    row: 7,
    offsetX: -4,
    offsetY: -4,
  },
  {
    frames: ["character_idle_0", "character_idle_1"],
    speed: 600,
    col: 1,
    row: 1,
    offsetX: 10,
    offsetY: -8,
  },
  // Flickering street lamps
  {
    frames: ["light_on", "light_on", "light_on", "light_off", "light_on"],
    speed: 400,
    col: 5,
    row: 2,
    offsetX: 0,
    offsetY: -16,
  },
  {
    frames: ["light_on", "light_on", "light_off", "light_on", "light_on"],
    speed: 350,
    col: 5,
    row: 5,
    offsetX: 0,
    offsetY: -16,
  },
  {
    frames: ["light_on", "light_on", "light_on", "light_on", "light_off"],
    speed: 500,
    col: 2,
    row: 2,
    offsetX: 0,
    offsetY: -16,
  },
];
