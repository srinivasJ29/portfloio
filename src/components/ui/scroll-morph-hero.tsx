"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { EtheralShadow } from "./etheral-shadow";

export type AnimationPhase = "scatter" | "circle";

interface FlipCardProps {
  src: string;
  index: number;
  target: { x: number; y: number; rotation: number; scale: number; opacity: number };
}

const IMG_WIDTH = 86;
const IMG_HEIGHT = 56;

function FlipCard({ src, index, target }: FlipCardProps) {
  return (
    <motion.div
      animate={{
        x: target.x,
        y: target.y,
        rotate: target.rotation,
        scale: target.scale,
        opacity: target.opacity,
      }}
      transition={{ type: "spring", stiffness: 36, damping: 16 }}
      style={{
        position: "absolute",
        width: IMG_WIDTH,
        height: IMG_HEIGHT,
      }}
      className="pointer-events-none"
    >
      <div className="relative h-full w-full rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-[#0C0E14]">
        <img
          src={src}
          alt={`preview-${index}`}
          className="h-full w-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
    </motion.div>
  );
}

const IMAGES = [
  "/images/earthai-cover.svg",
  "/images/handsign-cover.svg",
  "/images/naturekart-cover.svg",
  "/images/ai-stack-cover.svg",
  "/images/earthai-cover.svg",
  "/images/handsign-cover.svg",
  "/images/naturekart-cover.svg",
  "/images/ai-stack-cover.svg",
  "/images/earthai-cover.svg",
  "/images/handsign-cover.svg",
  "/images/naturekart-cover.svg",
  "/images/ai-stack-cover.svg",
];

const lerp = (start: number, end: number, t: number) => start * (1 - t) + end * t;
const TOTAL = IMAGES.length;

interface ScrollMorphHeroProps {
  onComplete: () => void;
}

export default function ScrollMorphHero({ onComplete }: ScrollMorphHeroProps) {
  const [phase, setPhase] = useState<AnimationPhase>("scatter");
  const [morphValue, setMorphValue] = useState(0);
  const [containerSize, setContainerSize] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const obs = new ResizeObserver((entries) => {
      const e = entries[0];
      setContainerSize({ width: e.contentRect.width, height: e.contentRect.height });
    });
    obs.observe(containerRef.current);
    setContainerSize({
      width: containerRef.current.offsetWidth,
      height: containerRef.current.offsetHeight,
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setPhase("circle"), 400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== "circle") return;
    let frame: number;
    let start: number | null = null;
    const duration = 1150;
    const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);
    const animate = (ts: number) => {
      if (!start) start = ts;
      const raw = Math.min((ts - start) / duration, 1);
      setMorphValue(easeInOut(raw));
      if (raw < 1) frame = requestAnimationFrame(animate);
      else onComplete();
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [phase, onComplete]);

  const scatterPositions = useMemo(
    () =>
      IMAGES.map((_, i) => {
        const angle = (i / TOTAL) * Math.PI * 2;
        const spread = 420 + (i % 3) * 90;
        return {
          x: Math.cos(angle) * spread,
          y: Math.sin(angle) * (spread * 0.65),
          rotation: ((i % 2 === 0 ? 1 : -1) * (15 + (i % 4) * 12)),
          scale: 0.7,
          opacity: 0,
        };
      }),
    []
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden flex items-center justify-center architectural-grid"
      style={{ background: "#06070A" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.14)_0%,transparent_55%)] pointer-events-none" />
      <EtheralShadow
        color="rgba(139, 92, 246, 0.14)"
        animation={{ scale: 70, speed: 60 }}
        noise={{ opacity: 0.25, scale: 1 }}
        sizing="fill"
      />

      {/* Skip control */}
      <button
        onClick={onComplete}
        className="absolute top-6 right-6 z-30 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9CA3AF] hover:text-white border border-white/10 hover:border-white/30 bg-white/[0.03] backdrop-blur-md px-4 py-1.5 rounded-full transition-colors cursor-pointer"
      >
        Skip →
      </button>

      {/* Center Wordmark */}
      <motion.div
        className="absolute z-10 flex flex-col items-center justify-center text-center pointer-events-none select-none px-4"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}
      >
        <p className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase text-[#A78BFA] tracking-[0.38em] mb-4">
          Portfolio · 2026
        </p>
        <h1 className="hero-heading text-5xl sm:text-7xl font-bold uppercase tracking-tight leading-none">
          Srinivas J
        </h1>
        <p className="mt-4 font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#9CA3AF]">
          AI-Integrated Full-Stack · Machine Learning
        </p>
      </motion.div>

      {/* Orbiting Cards */}
      <div className="relative w-full h-full flex items-center justify-center">
        {IMAGES.map((src, i) => {
          let target = scatterPositions[i];
          if (phase === "circle") {
            const isMobile = containerSize.width < 768;
            const minDim = Math.min(containerSize.width, containerSize.height);
            const radius = isMobile ? Math.min(minDim * 0.42, 185) : Math.min(minDim * 0.4, 340);
            const angle = (i / TOTAL) * 360;
            const rad = (angle * Math.PI) / 180;
            const circleX = Math.cos(rad) * radius;
            const circleY = Math.sin(rad) * radius;

            const explodeRadius = radius * (1 + morphValue * 2.8);
            const explodeX = Math.cos(rad) * explodeRadius;
            const explodeY = Math.sin(rad) * explodeRadius;

            target = {
              x: lerp(circleX, explodeX, morphValue),
              y: lerp(circleY, explodeY, morphValue),
              rotation: angle + 90,
              scale: lerp(1, 1.15, morphValue),
              opacity: lerp(0.85, 0, morphValue),
            };
          }

          return <FlipCard key={i} src={src} index={i} target={target} />;
        })}
      </div>
    </div>
  );
}
