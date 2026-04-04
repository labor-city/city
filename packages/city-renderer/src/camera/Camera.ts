import type { Container } from "pixi.js";

export interface CameraOptions {
  /** Viewport width */
  viewportWidth: number;
  /** Viewport height */
  viewportHeight: number;
  /** Enable gentle auto-scroll */
  autoScroll?: boolean;
  /** Auto-scroll speed in px/s */
  autoScrollSpeed?: number;
  /** Bounds for panning [minX, minY, maxX, maxY] */
  bounds?: [number, number, number, number];
}

/**
 * Camera controller for panning and auto-scrolling the isometric world.
 * Manipulates a PixiJS Container's position to simulate camera movement.
 */
export class Camera {
  private container: Container;
  private viewportWidth: number;
  private viewportHeight: number;
  private autoScroll: boolean;
  private autoScrollSpeed: number;
  private autoScrollAngle = 0;
  private bounds?: [number, number, number, number];

  private dragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private containerStartX = 0;
  private containerStartY = 0;

  constructor(container: Container, options: CameraOptions) {
    this.container = container;
    this.viewportWidth = options.viewportWidth;
    this.viewportHeight = options.viewportHeight;
    this.autoScroll = options.autoScroll ?? false;
    this.autoScrollSpeed = options.autoScrollSpeed ?? 15;
    this.bounds = options.bounds;
  }

  /** Center the camera on a world position */
  centerOn(worldX: number, worldY: number): void {
    this.container.x = this.viewportWidth / 2 - worldX;
    this.container.y = this.viewportHeight / 2 - worldY;
    this.clampToBounds();
  }

  /** Start a drag gesture */
  startDrag(screenX: number, screenY: number): void {
    this.dragging = true;
    this.dragStartX = screenX;
    this.dragStartY = screenY;
    this.containerStartX = this.container.x;
    this.containerStartY = this.container.y;
  }

  /** Update drag position */
  moveDrag(screenX: number, screenY: number): void {
    if (!this.dragging) return;
    this.container.x = this.containerStartX + (screenX - this.dragStartX);
    this.container.y = this.containerStartY + (screenY - this.dragStartY);
    this.clampToBounds();
  }

  /** End drag gesture */
  endDrag(): void {
    this.dragging = false;
  }

  /** Update auto-scroll (call each frame with delta in seconds) */
  update(deltaSec: number): void {
    if (!this.autoScroll || this.dragging) return;
    // Gentle figure-8-ish drift
    this.autoScrollAngle += deltaSec * 0.3;
    const dx = Math.sin(this.autoScrollAngle) * this.autoScrollSpeed * deltaSec;
    const dy = Math.cos(this.autoScrollAngle * 0.7) * this.autoScrollSpeed * 0.5 * deltaSec;
    this.container.x -= dx;
    this.container.y -= dy;
    this.clampToBounds();
  }

  /** Resize viewport */
  resize(width: number, height: number): void {
    this.viewportWidth = width;
    this.viewportHeight = height;
  }

  /** Set pan bounds */
  setBounds(bounds: [number, number, number, number]): void {
    this.bounds = bounds;
    this.clampToBounds();
  }

  private clampToBounds(): void {
    if (!this.bounds) return;
    const [minX, minY, maxX, maxY] = this.bounds;
    this.container.x = Math.min(Math.max(this.container.x, -maxX + this.viewportWidth), -minX);
    this.container.y = Math.min(Math.max(this.container.y, -maxY + this.viewportHeight), -minY);
  }
}
