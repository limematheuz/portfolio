import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type DistortionMode = "swirl" | "repel" | "attract";

export interface PixelatedCanvasProps {
  src: string;
  width?: number;
  height?: number;
  cellSize?: number;
  dotScale?: number;
  shape?: "square" | "circle";
  interactive?: boolean;
  distortionMode?: DistortionMode;
  distortionRadius?: number;
  distortionStrength?: number;
  followSpeed?: number;
  dropoutStrength?: number;
  tintColor?: string;
  tintStrength?: number;
  className?: string;
  onPointerCoordsChange?: (coords: { x: number; y: number } | null) => void;
}

interface SampledCell {
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
  a: number;
  seed: number;
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  if (clean.length === 6) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }
  return [59, 130, 246];
}

function hash2d(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function PixelatedCanvas({
  src,
  width = 420,
  height = 460,
  cellSize = 5,
  dotScale = 0.86,
  shape = "square",
  interactive = true,
  distortionMode = "swirl",
  distortionRadius = 95,
  distortionStrength = 14,
  followSpeed = 0.18,
  dropoutStrength = 0.06,
  tintColor = "#3b82f6",
  tintStrength = 0.12,
  className,
  onPointerCoordsChange,
}: PixelatedCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerTarget = useRef({ x: -9999, y: -9999, active: false });
  const pointerCurrent = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame = 0;
    let cancelled = false;
    let cells: SampledCell[] = [];

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const [tintR, tintG, tintB] = parseHexRgb(tintColor);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    const renderFrame = () => {
      if (cancelled) return;
      ctx.clearRect(0, 0, width, height);

      if (pointerTarget.current.active) {
        if (pointerCurrent.current.x < -1000) {
          pointerCurrent.current.x = pointerTarget.current.x;
          pointerCurrent.current.y = pointerTarget.current.y;
        } else {
          pointerCurrent.current.x +=
            (pointerTarget.current.x - pointerCurrent.current.x) * followSpeed;
          pointerCurrent.current.y +=
            (pointerTarget.current.y - pointerCurrent.current.y) * followSpeed;
        }
      } else {
        pointerCurrent.current.x += (-9999 - pointerCurrent.current.x) * 0.08;
        pointerCurrent.current.y += (-9999 - pointerCurrent.current.y) * 0.08;
      }

      const px = pointerCurrent.current.x;
      const py = pointerCurrent.current.y;
      const rSq = distortionRadius * distortionRadius;
      const dotSize = Math.max(1.2, cellSize * dotScale);
      const half = dotSize / 2;

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        let drawX = c.x;
        let drawY = c.y;

        if (interactive && !reducedMotion && pointerTarget.current.active) {
          const dx = c.x - px;
          const dy = c.y - py;
          const distSq = dx * dx + dy * dy;

          if (distSq < rSq && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / distortionRadius;
            const force = falloff * falloff * distortionStrength;
            const nx = dx / dist;
            const ny = dy / dist;

            if (distortionMode === "repel") {
              drawX += nx * force;
              drawY += ny * force;
            } else if (distortionMode === "attract") {
              drawX -= nx * force * 0.75;
              drawY -= ny * force * 0.75;
            } else {
              // Swirl: tangential twist + gentle radial push
              drawX += (-ny * force * 1.15 + nx * force * 0.3);
              drawY += (nx * force * 1.15 + ny * force * 0.3);
            }
          }
        }

        const r = Math.round(c.r * (1 - tintStrength) + tintR * tintStrength);
        const g = Math.round(c.g * (1 - tintStrength) + tintG * tintStrength);
        const b = Math.round(c.b * (1 - tintStrength) + tintB * tintStrength);

        ctx.fillStyle = `rgba(${r},${g},${b},${c.a.toFixed(3)})`;

        if (shape === "circle") {
          ctx.beginPath();
          ctx.arc(drawX, drawY, half, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(drawX - half, drawY - half, dotSize, dotSize);
        }
      }

      if (interactive && !reducedMotion) {
        animationFrame = requestAnimationFrame(renderFrame);
      }
    };

    img.onload = () => {
      if (cancelled) return;
      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      // Fit portrait cleanly anchored to bottom-center
      const scale = Math.min(width / img.width, height / img.height) * 0.96;
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const offsetX = (width - drawW) / 2;
      const offsetY = height - drawH;

      offCtx.clearRect(0, 0, width, height);
      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const nextCells: SampledCell[] = [];

      for (let y = Math.floor(cellSize / 2); y < height; y += cellSize) {
        for (let x = Math.floor(cellSize / 2); x < width; x += cellSize) {
          const idx = (y * width + x) * 4;
          const alpha = imageData[idx + 3];
          if (alpha < 28) continue;

          const seed = hash2d(x, y);
          // Apply stochastic feathering only along semi-transparent outer contour
          if (alpha < 190 && seed < dropoutStrength * 2.5) continue;

          nextCells.push({
            x,
            y,
            r: imageData[idx],
            g: imageData[idx + 1],
            b: imageData[idx + 2],
            a: alpha / 255,
            seed,
          });
        }
      }

      cells = nextCells;
      renderFrame();
    };

    return () => {
      cancelled = true;
      cancelAnimationFrame(animationFrame);
    };
  }, [
    src,
    width,
    height,
    cellSize,
    dotScale,
    shape,
    interactive,
    distortionMode,
    distortionRadius,
    distortionStrength,
    followSpeed,
    dropoutStrength,
    tintColor,
    tintStrength,
  ]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width, height }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        pointerTarget.current = { x, y, active: true };
        onPointerCoordsChange?.({ x: Math.round(x), y: Math.round(y) });
      }}
      onPointerLeave={() => {
        pointerTarget.current.active = false;
        onPointerCoordsChange?.(null);
      }}
      aria-label="Retrato interactivo pixelado de Matheus Ribeiro"
      role="img"
      className={cn("block max-w-full touch-none select-none", className)}
    />
  );
}
