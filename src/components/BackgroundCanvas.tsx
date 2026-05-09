"use client";

import { useEffect, useRef } from "react";

/** Animated dot-grid background — pure canvas, no gradients */
export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const COLS = 28;
    const ROWS = 18;
    const DOT_R = 1.2;
    const ACCENT = "163, 230, 53"; // lime-400 rgb

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const colGap = canvas.width / (COLS - 1);
      const rowGap = canvas.height / (ROWS - 1);

      for (let c = 0; c < COLS; c++) {
        for (let r = 0; r < ROWS; r++) {
          const x = c * colGap;
          const y = r * rowGap;

          // Wave offset per dot
          const wave = Math.sin(t * 0.6 + c * 0.5 + r * 0.4) * 0.5 + 0.5;
          const isAccent = wave > 0.82;

          ctx.beginPath();
          ctx.arc(x, y, DOT_R + (isAccent ? 1.2 : 0), 0, Math.PI * 2);

          if (isAccent) {
            ctx.fillStyle = `rgba(${ACCENT}, ${0.7 + wave * 0.3})`;
          } else {
            ctx.fillStyle = `rgba(255, 255, 255, ${0.06 + wave * 0.08})`;
          }

          ctx.fill();
        }
      }

      // Slowly moving horizontal scan line
      const scanY = ((Math.sin(t * 0.15) + 1) / 2) * canvas.height;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(canvas.width, scanY);
      ctx.strokeStyle = `rgba(${ACCENT}, 0.06)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      t += 0.016;
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} id="bg-canvas" />;
}
