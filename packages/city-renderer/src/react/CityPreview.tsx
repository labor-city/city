import { useEffect, useRef } from "react";
import { CityRenderer } from "../CityRenderer.js";
import type { CityRendererConfig } from "../engine/types.js";

export interface CityPreviewProps {
  /** Width in CSS pixels (default: 800) */
  width?: number;
  /** Height in CSS pixels (default: 450) */
  height?: number;
  /** Override renderer config */
  config?: Partial<CityRendererConfig>;
  /** Additional CSS class for the container div */
  className?: string;
  /** Inline styles for the container div */
  style?: React.CSSProperties;
}

/**
 * React component that wraps the CityRenderer for easy embedding
 * in Astro or any React-based page.
 *
 * Usage:
 * ```tsx
 * <CityPreview width={800} height={450} />
 * ```
 */
export function CityPreview({
  width = 800,
  height = 450,
  config,
  className,
  style,
}: CityPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<CityRenderer | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const renderer = new CityRenderer({
      width,
      height,
      ...config,
    });

    rendererRef.current = renderer;

    renderer.init(el).catch((err) => {
      console.error("[CityPreview] Failed to initialize:", err);
    });

    return () => {
      renderer.destroy();
      rendererRef.current = null;
    };
  }, [width, height, config]);

  // Handle resize
  useEffect(() => {
    const renderer = rendererRef.current;
    if (renderer) {
      renderer.resize(width, height);
    }
  }, [width, height]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        width,
        height,
        overflow: "hidden",
        borderRadius: "8px",
        ...style,
      }}
    />
  );
}
