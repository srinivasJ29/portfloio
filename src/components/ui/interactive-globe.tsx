'use client';

import { useEffect, useRef } from 'react';
import createGlobe from 'cobe';

export function InteractiveGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionStart = useRef<number>(0);
  const rRef = useRef<number>(0);

  useEffect(() => {
    if (!canvasRef.current) return;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: 360 * 2,
      height: 360 * 2,
      phi: 0,
      theta: 0.25, // Slight tilt to expose the northern hemisphere and India better
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.16, 0.17, 0.22], // Subtle slate continents
      markerColor: [139 / 255, 92 / 255, 246 / 255], // Violet marker for Madurai
      glowColor: [0.14, 0.12, 0.22], // Soft atmospheric halo
      markers: [
        // Madurai, Tamil Nadu, India (Lat: 9.9252, Lon: 78.1198)
        { location: [9.9252, 78.1198], size: 0.08 }
      ]
    });

    let animationFrameId: number;
    const tick = () => {
      // Slow auto-rotation when not interacting
      if (pointerInteracting.current === null) {
        rRef.current += 0.004;
      }
      globe.update({ phi: rRef.current });
      animationFrameId = requestAnimationFrame(tick);
    };
    animationFrameId = requestAnimationFrame(tick);

    return () => {
      globe.destroy();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] flex items-center justify-center select-none bg-transparent">
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', maxWidth: '100%', aspectRatio: '1', cursor: 'grab' }}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX - pointerInteractionStart.current;
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
        }}
        onPointerMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current;
            pointerInteractionStart.current = e.clientX - pointerInteracting.current;
            rRef.current = delta / 200;
          }
        }}
      />
    </div>
  );
}
