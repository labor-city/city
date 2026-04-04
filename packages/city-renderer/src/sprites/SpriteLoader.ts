import { Assets, type Spritesheet, Texture } from "pixi.js";

/**
 * Manages sprite atlas loading with fallback to procedural placeholder tiles.
 * When an atlas URL is provided it loads that; otherwise it generates
 * colored rectangle textures so the renderer works without external assets.
 */
export class SpriteLoader {
  private textures = new Map<string, Texture>();
  private loaded = false;

  /** Load a spritesheet atlas from URL */
  async loadAtlas(url: string): Promise<void> {
    const sheet: Spritesheet = await Assets.load(url);
    if (sheet.textures) {
      for (const [name, tex] of Object.entries(sheet.textures)) {
        this.textures.set(name, tex);
      }
    }
    this.loaded = true;
  }

  /** Generate procedural placeholder textures for development */
  generatePlaceholders(tileWidth: number, tileHeight: number): void {
    const placeholders: Record<string, number> = {
      grass: 0x4a7c3f,
      grass_dark: 0x3d6b34,
      road: 0x666666,
      water: 0x3a7cbd,
      sand: 0xc2a860,
      building_small: 0x8b7355,
      building_medium: 0x7a6548,
      building_tall: 0x6b5a42,
      tree: 0x2d5a1e,
      lamp: 0xccb44d,
      character_idle_0: 0xcc6644,
      character_idle_1: 0xcc6644,
      character_walk_0: 0xbb5533,
      character_walk_1: 0xaa4422,
      character_walk_2: 0xbb5533,
      character_walk_3: 0xcc6644,
      light_on: 0xffdd44,
      light_off: 0x665522,
    };

    for (const [name, color] of Object.entries(placeholders)) {
      this.textures.set(name, this.createColorTexture(tileWidth, tileHeight, color, name));
    }
    this.loaded = true;
  }

  /** Get a texture by frame name, falling back to a magenta placeholder */
  getTexture(frame: string): Texture {
    return this.textures.get(frame) ?? this.getMissingTexture();
  }

  /** Check if any textures are loaded */
  get isLoaded(): boolean {
    return this.loaded;
  }

  private missingTexture?: Texture;
  private getMissingTexture(): Texture {
    if (!this.missingTexture) {
      this.missingTexture = this.createColorTexture(64, 32, 0xff00ff, "missing");
    }
    return this.missingTexture;
  }

  private createColorTexture(w: number, h: number, color: number, _label: string): Texture {
    // Create a canvas-based texture for placeholder tiles
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d")!;

    const r = (color >> 16) & 0xff;
    const g = (color >> 8) & 0xff;
    const b = color & 0xff;

    // Draw isometric diamond shape
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.beginPath();
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w, h / 2);
    ctx.lineTo(w / 2, h);
    ctx.lineTo(0, h / 2);
    ctx.closePath();
    ctx.fill();

    // Subtle border
    ctx.strokeStyle = `rgba(0,0,0,0.2)`;
    ctx.lineWidth = 1;
    ctx.stroke();

    return Texture.from(canvas);
  }
}
