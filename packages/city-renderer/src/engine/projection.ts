import type { IsoConfig, ScreenPos, TileCoord } from "./types.js";

/**
 * Convert tile coordinates to screen position (2:1 isometric).
 * Standard diamond/staggered projection.
 */
export function tileToScreen(coord: TileCoord, config: IsoConfig): ScreenPos {
  const halfW = config.tileWidth / 2;
  const halfH = config.tileHeight / 2;
  return {
    x: config.originX + (coord.col - coord.row) * halfW,
    y: config.originY + (coord.col + coord.row) * halfH,
  };
}

/**
 * Convert screen position to the nearest tile coordinate.
 */
export function screenToTile(pos: ScreenPos, config: IsoConfig): TileCoord {
  const halfW = config.tileWidth / 2;
  const halfH = config.tileHeight / 2;
  const rx = (pos.x - config.originX) / halfW;
  const ry = (pos.y - config.originY) / halfH;
  return {
    col: Math.round((rx + ry) / 2),
    row: Math.round((ry - rx) / 2),
  };
}

/**
 * Create a default IsoConfig for given tile dimensions and canvas size.
 */
export function createIsoConfig(
  tileWidth: number,
  tileHeight: number,
  canvasWidth: number,
): IsoConfig {
  return {
    tileWidth,
    tileHeight,
    originX: canvasWidth / 2,
    originY: 64, // top padding
  };
}
