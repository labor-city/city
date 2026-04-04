/** World-space tile coordinate */
export interface TileCoord {
  col: number;
  row: number;
}

/** Screen-space pixel position */
export interface ScreenPos {
  x: number;
  y: number;
}

/** Isometric projection config */
export interface IsoConfig {
  tileWidth: number;
  tileHeight: number;
  /** Origin offset in screen pixels */
  originX: number;
  originY: number;
}

/** A single tile in the map */
export interface TileData {
  /** Sprite frame name in the atlas */
  frame: string;
  /** Elevation (0 = ground) */
  elevation: number;
  /** Optional decoration overlays */
  overlays?: string[];
}

/** Complete tile map definition */
export interface TileMapData {
  cols: number;
  rows: number;
  tiles: TileData[][];
}

/** Ambient animation definition */
export interface AnimationDef {
  /** Sprite frame names for animation sequence */
  frames: string[];
  /** Ms per frame */
  speed: number;
  /** Tile position */
  col: number;
  row: number;
  /** Pixel offset from tile origin */
  offsetX?: number;
  offsetY?: number;
}

/** City renderer configuration */
export interface CityRendererConfig {
  /** Canvas width */
  width: number;
  /** Canvas height */
  height: number;
  /** Tile dimensions (default: 64x32 for 2:1 iso) */
  tileWidth?: number;
  tileHeight?: number;
  /** Enable gentle auto-scroll */
  autoScroll?: boolean;
  /** Auto-scroll speed in px/s */
  autoScrollSpeed?: number;
  /** Background color */
  backgroundColor?: number;
  /** Path or URL to sprite atlas JSON */
  atlasUrl?: string;
  /** Preferred renderer: 'webgl' | 'webgpu' */
  preferredRenderer?: "webgl" | "webgpu";
  /** Device pixel ratio override */
  resolution?: number;
}
