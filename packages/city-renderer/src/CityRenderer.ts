import { Application, Container } from 'pixi.js';
import { AnimationManager } from './animations/AnimationManager.js';
import { Camera } from './camera/Camera.js';
import { createIsoConfig } from './engine/projection.js';
import type { AnimationDef, CityRendererConfig, IsoConfig, TileMapData } from './engine/types.js';
import { TileMapRenderer } from './map/TileMapRenderer.js';
import { PREVIEW_ANIMATIONS, PREVIEW_MAP } from './map/previewMap.js';
import { SpriteLoader } from './sprites/SpriteLoader.js';

/**
 * Main city renderer — orchestrates PixiJS app, tile rendering,
 * camera, sprites, and animations into a cohesive isometric city view.
 */
export class CityRenderer {
  private app: Application;
  private worldContainer = new Container();
  private camera!: Camera;
  private spriteLoader = new SpriteLoader();
  private tileMapRenderer!: TileMapRenderer;
  private animationManager!: AnimationManager;
  private isoConfig!: IsoConfig;
  private config: Required<CityRendererConfig>;
  private initialized = false;

  constructor(config: CityRendererConfig) {
    this.config = {
      width: config.width,
      height: config.height,
      tileWidth: config.tileWidth ?? 64,
      tileHeight: config.tileHeight ?? 32,
      autoScroll: config.autoScroll ?? true,
      autoScrollSpeed: config.autoScrollSpeed ?? 15,
      backgroundColor: config.backgroundColor ?? 0x1a1a2e,
      atlasUrl: config.atlasUrl ?? '',
      preferredRenderer: config.preferredRenderer ?? 'webgl',
      resolution: config.resolution ?? Math.min(window.devicePixelRatio, 2),
    };

    this.app = new Application();
  }

  /** Initialize the renderer and mount to a DOM element */
  async init(container: HTMLElement): Promise<void> {
    if (this.initialized) return;

    await this.app.init({
      width: this.config.width,
      height: this.config.height,
      backgroundColor: this.config.backgroundColor,
      resolution: this.config.resolution,
      autoDensity: true,
      antialias: true,
      preference: this.config.preferredRenderer,
    });

    container.appendChild(this.app.canvas);

    // Load sprites
    if (this.config.atlasUrl) {
      await this.spriteLoader.loadAtlas(this.config.atlasUrl);
    } else {
      this.spriteLoader.generatePlaceholders(
        this.config.tileWidth,
        this.config.tileHeight,
      );
    }

    // Set up isometric config
    this.isoConfig = createIsoConfig(
      this.config.tileWidth,
      this.config.tileHeight,
      this.config.width,
    );

    // Build the world
    this.app.stage.addChild(this.worldContainer);
    this.loadMap(PREVIEW_MAP, PREVIEW_ANIMATIONS);

    // Set up camera
    const bounds = this.tileMapRenderer.getWorldBounds();
    this.camera = new Camera(this.worldContainer, {
      viewportWidth: this.config.width,
      viewportHeight: this.config.height,
      autoScroll: this.config.autoScroll,
      autoScrollSpeed: this.config.autoScrollSpeed,
      bounds: [bounds.minX, bounds.minY, bounds.maxX, bounds.maxY],
    });

    // Center camera on the map
    const centerScreen = {
      x: (bounds.minX + bounds.maxX) / 2,
      y: (bounds.minY + bounds.maxY) / 2,
    };
    this.camera.centerOn(centerScreen.x, centerScreen.y);

    // Input handling for pan
    this.setupInputHandlers();

    // Game loop
    this.app.ticker.add((ticker) => {
      const deltaSec = ticker.deltaMS / 1000;
      this.camera.update(deltaSec);
      this.animationManager.update(ticker.deltaMS);
    });

    this.initialized = true;
  }

  /** Load a custom map (or use the default preview map) */
  loadMap(map: TileMapData, animations?: AnimationDef[]): void {
    // Tile map
    this.tileMapRenderer = new TileMapRenderer(map, this.isoConfig, this.spriteLoader);
    this.tileMapRenderer.build();
    this.worldContainer.addChild(this.tileMapRenderer.container);

    // Animations
    this.animationManager = new AnimationManager(this.isoConfig, this.spriteLoader);
    if (animations) {
      this.animationManager.addAnimations(animations);
    }
    this.worldContainer.addChild(this.animationManager.container);
  }

  /** Resize the renderer */
  resize(width: number, height: number): void {
    this.app.renderer.resize(width, height);
    this.camera?.resize(width, height);
  }

  /** Clean up and remove from DOM */
  destroy(): void {
    this.app.ticker.stop();
    this.animationManager?.clear();
    this.app.destroy(true, { children: true });
    this.initialized = false;
  }

  /** Access the PixiJS application (for advanced use) */
  get pixiApp(): Application {
    return this.app;
  }

  private setupInputHandlers(): void {
    const canvas = this.app.canvas;

    // Pointer-based pan
    canvas.addEventListener('pointerdown', (e: PointerEvent) => {
      this.camera.startDrag(e.clientX, e.clientY);
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e: PointerEvent) => {
      this.camera.moveDrag(e.clientX, e.clientY);
    });

    canvas.addEventListener('pointerup', () => {
      this.camera.endDrag();
    });

    canvas.addEventListener('pointercancel', () => {
      this.camera.endDrag();
    });
  }
}
