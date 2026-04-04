import { Container, Sprite, type Texture } from "pixi.js";
import { tileToScreen } from "../engine/projection.js";
import type { AnimationDef, IsoConfig } from "../engine/types.js";
import type { SpriteLoader } from "../sprites/SpriteLoader.js";

interface ActiveAnimation {
  def: AnimationDef;
  sprite: Sprite;
  textures: Texture[];
  currentFrame: number;
  elapsed: number;
}

/**
 * Manages ambient sprite animations (walking characters, flickering lights).
 * Each animation cycles through its frame sequence at the configured speed.
 */
export class AnimationManager {
  readonly container = new Container();
  private animations: ActiveAnimation[] = [];

  constructor(
    private isoConfig: IsoConfig,
    private spriteLoader: SpriteLoader,
  ) {}

  /** Add animations to the scene. Call after textures are loaded. */
  addAnimations(defs: AnimationDef[]): void {
    for (const def of defs) {
      const textures = def.frames.map((f) => this.spriteLoader.getTexture(f));
      const sprite = new Sprite(textures[0]);
      sprite.anchor.set(0.5, 1);
      sprite.scale.set(0.5);

      const screen = tileToScreen({ col: def.col, row: def.row }, this.isoConfig);
      sprite.x = screen.x + (def.offsetX ?? 0);
      sprite.y = screen.y + (def.offsetY ?? 0);
      sprite.zIndex = (def.row + def.col) * 10 + 5;

      this.container.addChild(sprite);
      this.animations.push({
        def,
        sprite,
        textures,
        currentFrame: 0,
        elapsed: Math.random() * def.speed, // stagger start times
      });
    }

    this.container.sortableChildren = true;
  }

  /** Update all animations. Call each frame with delta in milliseconds. */
  update(deltaMs: number): void {
    for (const anim of this.animations) {
      anim.elapsed += deltaMs;
      if (anim.elapsed >= anim.def.speed) {
        anim.elapsed -= anim.def.speed;
        anim.currentFrame = (anim.currentFrame + 1) % anim.textures.length;
        anim.sprite.texture = anim.textures[anim.currentFrame]!;
      }
    }
  }

  /** Remove all animations */
  clear(): void {
    for (const anim of this.animations) {
      anim.sprite.destroy();
    }
    this.animations = [];
    this.container.removeChildren();
  }
}
