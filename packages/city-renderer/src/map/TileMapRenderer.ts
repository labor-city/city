import { Container, Sprite } from "pixi.js";
import { tileToScreen } from "../engine/projection.js";
import type { IsoConfig, TileMapData } from "../engine/types.js";
import type { SpriteLoader } from "../sprites/SpriteLoader.js";

/**
 * Renders a TileMapData into a PixiJS Container using isometric projection.
 * Tiles are sorted by depth (back-to-front) for correct overlap.
 */
export class TileMapRenderer {
  readonly container = new Container();
  private sprites: Sprite[] = [];

  constructor(
    private map: TileMapData,
    private isoConfig: IsoConfig,
    private spriteLoader: SpriteLoader,
  ) {}

  /** Build all tile sprites. Call once after textures are loaded. */
  build(): void {
    this.clear();

    for (let row = 0; row < this.map.rows; row++) {
      for (let col = 0; col < this.map.cols; col++) {
        const tile = this.map.tiles[row]![col]!;
        const screen = tileToScreen({ col, row }, this.isoConfig);

        // Base tile
        const sprite = new Sprite(this.spriteLoader.getTexture(tile.frame));
        sprite.anchor.set(0.5, 0.5);
        sprite.x = screen.x;
        sprite.y = screen.y - tile.elevation * (this.isoConfig.tileHeight / 2);
        // Sort by depth: row + col gives painter's order, elevation adds on top
        sprite.zIndex = (row + col) * 10 + tile.elevation;
        this.container.addChild(sprite);
        this.sprites.push(sprite);

        // Elevation sides (fake 3D depth for buildings)
        if (tile.elevation > 0) {
          this.addElevationSides(sprite, tile.elevation, tile.frame);
        }

        // Overlay decorations
        if (tile.overlays) {
          for (const overlay of tile.overlays) {
            const oSprite = new Sprite(this.spriteLoader.getTexture(overlay));
            oSprite.anchor.set(0.5, 1);
            oSprite.x = screen.x;
            oSprite.y = screen.y - tile.elevation * (this.isoConfig.tileHeight / 2);
            oSprite.zIndex = (row + col) * 10 + tile.elevation + 1;
            this.container.addChild(oSprite);
            this.sprites.push(oSprite);
          }
        }
      }
    }

    this.container.sortableChildren = true;
  }

  /** Get the world bounds of the rendered map */
  getWorldBounds(): { minX: number; minY: number; maxX: number; maxY: number } {
    // Top-left tile
    const topLeft = tileToScreen({ col: 0, row: this.map.rows - 1 }, this.isoConfig);
    // Top-right tile
    const topRight = tileToScreen({ col: this.map.cols - 1, row: 0 }, this.isoConfig);
    // Bottom tile
    const bottom = tileToScreen({ col: this.map.cols - 1, row: this.map.rows - 1 }, this.isoConfig);
    // Top tile
    const top = tileToScreen({ col: 0, row: 0 }, this.isoConfig);

    const pad = this.isoConfig.tileWidth;
    return {
      minX: topLeft.x - pad,
      minY: top.y - pad * 2,
      maxX: topRight.x + pad,
      maxY: bottom.y + pad,
    };
  }

  private addElevationSides(_baseSprite: Sprite, elevation: number, _frame: string): void {
    // In production with real sprites, elevation sides would be separate
    // sprite frames. For placeholders, the elevated tile position is enough
    // to convey depth. This is a hook for PixelArtist's building sprites.
    void elevation;
  }

  private clear(): void {
    for (const sprite of this.sprites) {
      sprite.destroy();
    }
    this.sprites = [];
    this.container.removeChildren();
  }
}
