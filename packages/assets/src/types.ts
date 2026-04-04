/** Sprite frame definition for PixiJS atlas */
export interface SpriteFrame {
  frame: { x: number; y: number; w: number; h: number };
  rotated: boolean;
  trimmed: boolean;
  spriteSourceSize: { x: number; y: number; w: number; h: number };
  sourceSize: { w: number; h: number };
  anchor?: { x: number; y: number };
}

/** PixiJS-compatible sprite atlas format */
export interface SpriteAtlas {
  frames: Record<string, SpriteFrame>;
  meta: {
    app: string;
    version: string;
    image: string;
    format: string;
    size: { w: number; h: number };
    scale: string;
  };
  animations?: Record<string, string[]>;
}

/** Sprite category for organization */
export type SpriteCategory = "buildings" | "tiles" | "characters" | "decorations";

/** Individual sprite definition used by the generator */
export interface SpriteDefinition {
  name: string;
  category: SpriteCategory;
  width: number;
  height: number;
  /** Pixel data as 2D array of hex color strings (row-major). Empty string = transparent. */
  pixels: string[][];
  anchor?: { x: number; y: number };
}

/** Animation definition */
export interface AnimationDefinition {
  name: string;
  frames: string[];
  speed?: number;
}

/** Tile size constants */
export const TILE_SIZE = 64;
export const HALF_TILE = 32;

/** Isometric projection constants (2:1 ratio) */
export const ISO = {
  tileWidth: 64,
  tileHeight: 32,
  /** Half-tile for positioning */
  halfW: 32,
  halfH: 16,
} as const;
