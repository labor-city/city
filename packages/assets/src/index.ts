export { palette } from "./palette.js";
export type { Palette } from "./palette.js";
export type {
	SpriteFrame,
	SpriteAtlas,
	SpriteCategory,
	SpriteDefinition,
	AnimationDefinition,
} from "./types.js";
export { TILE_SIZE, HALF_TILE, ISO } from "./types.js";

/** Sprite names available in the atlas */
export const SPRITE_NAMES = {
	// Tiles
	TILE_GRASS: "tile_grass",
	TILE_PAVEMENT: "tile_pavement",
	TILE_ROAD_H: "tile_road_h",
	TILE_ROAD_V: "tile_road_v",
	TILE_INTERSECTION: "tile_intersection",

	// Buildings
	BUILDING_OFFICE: "building_office",
	BUILDING_APARTMENT: "building_apartment",
	BUILDING_STARTUP: "building_startup",
	BUILDING_COFFEE: "building_coffee",
	BUILDING_WAREHOUSE: "building_warehouse",
	BUILDING_PARK: "building_park",

	// Characters (idle animation frames)
	CHAR_DEV1_IDLE1: "char_dev1_idle1",
	CHAR_DEV1_IDLE2: "char_dev1_idle2",
	CHAR_DEV2_IDLE1: "char_dev2_idle1",
	CHAR_DEV2_IDLE2: "char_dev2_idle2",
	CHAR_DEV3_IDLE1: "char_dev3_idle1",
	CHAR_DEV3_IDLE2: "char_dev3_idle2",

	// Decorations
	DECO_TREE: "deco_tree",
	DECO_LAMPPOST: "deco_lamppost",
	DECO_BENCH: "deco_bench",
} as const;

/** Animation names in the atlas */
export const ANIMATION_NAMES = {
	CHAR_DEV1_IDLE: "char_dev1_idle",
	CHAR_DEV2_IDLE: "char_dev2_idle",
	CHAR_DEV3_IDLE: "char_dev3_idle",
} as const;
