"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import { createNoise3D } from "simplex-noise";
import { cn } from "@/lib/utils";

interface VortexProps {
  children?: ReactNode;
  className?: string;
  containerClassName?: string;
  particleCount?: number;
  rangeY?: number;
  baseHue?: number;
  baseSpeed?: number;
  rangeSpeed?: number;
  baseRadius?: number;
  rangeRadius?: number;
  backgroundColor?: string;
}

export const Vortex = ({
  children,
  className,
  containerClassName,
  particleCount = 700,
  rangeY = 100,
  baseHue = 220,
  baseSpeed = 0,
  rangeSpeed = 1.5,
  baseRadius = 1,
  rangeRadius = 2,
  backgroundColor = "transparent",
}: VortexProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !container || !ctx) return;

    const particlePropCount = 9;
    const particlePropsLength = particleCount * particlePropCount;
    const baseTTL = 50;
    const rangeTTL = 150;
    const rangeHue = 100;
    const noiseSteps = 3;
    const xOff = 0.00125;
    const yOff = 0.00125;
    const zOff = 0.0005;

    // Animation state belongs to this effect, so rendering stays pure and each
    // mounted canvas owns its own noise source and particle simulation.
    let tick = 0;
    let particleProps = new Float32Array(particlePropsLength);
    const center: [number, number] = [0, 0];
    const noise3D = createNoise3D();
    let animationFrameId: number | null = null;

    const rand = (n: number) => n * Math.random();
    const randRange = (n: number) => n - rand(2 * n);
    const fadeInOut = (t: number, m: number) => {
      const fade = 0.1;
      const t2 = t / m;
      return t2 < fade ? t2 / fade : t2 > 1 - fade ? (1 - t2) / fade : 1;
    };
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const initParticle = (i: number) => {
      const x = rand(canvas.width);
      const y = center[1] + randRange(rangeY);
      const vx = 0;
      const vy = 0;
      const life = 0;
      const ttl = baseTTL + rand(rangeTTL);
      const speed = baseSpeed + rand(rangeSpeed);
      const radius = baseRadius + rand(rangeRadius);
      const hue = baseHue + rand(rangeHue);

      particleProps.set([x, y, vx, vy, life, ttl, speed, radius, hue], i);
    };

    const initParticles = () => {
      tick = 0;
      particleProps = new Float32Array(particlePropsLength);
      for (let i = 0; i < particlePropsLength; i += particlePropCount) {
        initParticle(i);
      }
    };

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (width <= 0 || height <= 0) return false;

      const nextWidth = Math.ceil(width);
      const nextHeight = Math.ceil(height);
      center[0] = nextWidth / 2;
      center[1] = nextHeight / 2;
      if (canvas.width === nextWidth && canvas.height === nextHeight) return false;

      canvas.width = nextWidth;
      canvas.height = nextHeight;
      return true;
    };

    const drawParticle = (x: number, y: number, life: number, ttl: number, radius: number, hue: number) => {
      ctx.save();
      ctx.globalAlpha = fadeInOut(life, ttl);
      ctx.fillStyle = `hsl(${hue}, 60%, 60%)`;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const checkBounds = (x: number, y: number) =>
      x > canvas.width || x < 0 || y > canvas.height || y < 0;

    const updateParticle = (i: number) => {
      const x = particleProps[i];
      const y = particleProps[i + 1];
      const vx = particleProps[i + 2];
      const vy = particleProps[i + 3];
      const life = particleProps[i + 4];
      const ttl = particleProps[i + 5];
      const speed = particleProps[i + 6];
      const radius = particleProps[i + 7];
      const hue = particleProps[i + 8];

      const angle = noise3D(x * xOff, y * yOff, tick * zOff) * Math.PI * noiseSteps;
      const nextX = x + (vx + Math.cos(angle) * speed) * 0.5;
      const nextY = y + (vy + Math.sin(angle) * speed) * 0.5;

      particleProps[i] = nextX;
      particleProps[i + 1] = nextY;
      particleProps[i + 2] = lerp(vx, Math.cos(angle) * speed, 0.05);
      particleProps[i + 3] = lerp(vy, Math.sin(angle) * speed, 0.05);
      particleProps[i + 4] = life + 1;

      drawParticle(nextX, nextY, life, ttl, radius, hue);
      if (life > ttl || checkBounds(nextX, nextY)) initParticle(i);
    };

    const drawParticles = () => {
      for (let i = 0; i < particlePropsLength; i += particlePropCount) {
        updateParticle(i);
      }
    };

    const renderGlow = () => {
      ctx.save();
      ctx.filter = "blur(8px)";
      ctx.globalCompositeOperation = "lighter";
      ctx.drawImage(canvas, 0, 0);
      ctx.restore();

      ctx.save();
      ctx.filter = "blur(4px)";
      ctx.globalCompositeOperation = "lighter";
      ctx.drawImage(canvas, 0, 0);
      ctx.restore();
    };

    const renderToScreen = () => {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.drawImage(canvas, 0, 0);
      ctx.restore();
    };

    const draw = () => {
      tick++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      drawParticles();
      renderGlow();
      renderToScreen();
      animationFrameId = window.requestAnimationFrame(draw);
    };

    const handleResize = () => {
      if (resize()) initParticles();
    };

    if (resize()) initParticles();
    draw();
    const observer = new ResizeObserver(handleResize);
    observer.observe(container);

    return () => {
      observer.disconnect();
      if (animationFrameId !== null) window.cancelAnimationFrame(animationFrameId);
    };
  }, [
    backgroundColor,
    baseHue,
    baseRadius,
    baseSpeed,
    particleCount,
    rangeRadius,
    rangeSpeed,
    rangeY,
  ]);

  return (
    <div className={cn("relative w-full", containerClassName)}>
      <motion.div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <canvas ref={canvasRef} className="h-full w-full" />
      </motion.div>
      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
};
