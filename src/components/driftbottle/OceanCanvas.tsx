import { useEffect, useRef } from 'react';

export function OceanCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const stars: { x: number; y: number; size: number; baseAlpha: number }[] = [];
    for (let i = 0; i < 100; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.4,
        size: Math.random() * 1.5 + 0.5,
        baseAlpha: Math.random() * 0.5 + 0.3,
      });
    }

    const render = () => {
      timeRef.current += 0.008;
      const t = timeRef.current;
      const w = canvas.width;
      const h = canvas.height;

      const skyGradient = ctx.createLinearGradient(0, 0, 0, h * 0.55);
      skyGradient.addColorStop(0, '#0a0e27');
      skyGradient.addColorStop(0.5, '#0f1a3d');
      skyGradient.addColorStop(1, '#1a2847');
      ctx.fillStyle = skyGradient;
      ctx.fillRect(0, 0, w, h * 0.55);

      stars.forEach((s) => {
        const twinkle = 0.5 + 0.5 * Math.sin(t * 2 + s.x * 0.01);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.baseAlpha * twinkle})`;
        ctx.fill();
      });

      const moonX = w * 0.75;
      const moonY = h * 0.18;
      const moonR = Math.min(w, h) * 0.06;

      const moonGlow = ctx.createRadialGradient(moonX, moonY, 0, moonX, moonY, moonR * 4);
      moonGlow.addColorStop(0, 'rgba(255,250,230,0.15)');
      moonGlow.addColorStop(0.5, 'rgba(255,250,230,0.05)');
      moonGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = moonGlow;
      ctx.fillRect(moonX - moonR * 4, moonY - moonR * 4, moonR * 8, moonR * 8);

      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
      const moonGrad = ctx.createRadialGradient(moonX - moonR * 0.3, moonY - moonR * 0.3, 0, moonX, moonY, moonR);
      moonGrad.addColorStop(0, '#fffdf5');
      moonGrad.addColorStop(0.7, '#f5f0e0');
      moonGrad.addColorStop(1, '#e8e0c8');
      ctx.fillStyle = moonGrad;
      ctx.fill();

      const seaTop = h * 0.55;
      const seaGradient = ctx.createLinearGradient(0, seaTop, 0, h);
      seaGradient.addColorStop(0, '#0f2847');
      seaGradient.addColorStop(0.3, '#0a1f38');
      seaGradient.addColorStop(0.7, '#061528');
      seaGradient.addColorStop(1, '#030a14');
      ctx.fillStyle = seaGradient;
      ctx.fillRect(0, seaTop, w, h - seaTop);

      const reflectionTop = seaTop;
      const reflectionBottom = h;
      const reflectionCenterX = moonX;
      const reflectionWidth = moonR * 3;

      for (let y = reflectionTop; y < reflectionBottom; y += 3) {
        const progress = (y - reflectionTop) / (reflectionBottom - reflectionTop);
        const waveOffset = Math.sin(t * 1.5 + y * 0.08) * 10 * (1 - progress);
        const alpha = 0.35 * (1 - progress * 0.8);
        const widthFactor = 1 + progress * 1.5;
        const x = reflectionCenterX + waveOffset;

        ctx.beginPath();
        const grad = ctx.createLinearGradient(x - reflectionWidth * widthFactor, y, x + reflectionWidth * widthFactor, y);
        grad.addColorStop(0, `rgba(255,250,230,0)`);
        grad.addColorStop(0.3, `rgba(255,250,230,${alpha})`);
        grad.addColorStop(0.5, `rgba(255,250,230,${alpha * 1.2})`);
        grad.addColorStop(0.7, `rgba(255,250,230,${alpha})`);
        grad.addColorStop(1, `rgba(255,250,230,0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(x - reflectionWidth * widthFactor, y, reflectionWidth * 2 * widthFactor, 3);
      }

      for (let layer = 0; layer < 4; layer++) {
        const layerY = seaTop + (h - seaTop) * (0.15 + layer * 0.2);
        ctx.beginPath();
        ctx.moveTo(0, layerY);

        for (let x = 0; x <= w; x += 5) {
          const wave = Math.sin(t * (1.2 + layer * 0.3) + x * 0.015 + layer) * (6 + layer * 3)
            + Math.sin(t * (0.8 + layer * 0.2) + x * 0.025 - layer * 0.5) * (3 + layer * 2);
          ctx.lineTo(x, layerY + wave);
        }

        ctx.strokeStyle = `rgba(100,180,255,${0.08 + layer * 0.02})`;
        ctx.lineWidth = 1 + layer * 0.3;
        ctx.stroke();
      }

      for (let i = 0; i < 30; i++) {
        const rx = ((t * 30 + i * 137) % w);
        const ry = seaTop + ((Math.sin(t * 0.5 + i) * 0.5 + 0.5) * (h - seaTop - 40)) + 20;
        const rSize = 1 + Math.sin(t * 2 + i) * 0.5;
        const rAlpha = 0.1 + Math.sin(t * 3 + i * 0.7) * 0.05;

        ctx.beginPath();
        ctx.arc(rx, ry, rSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180,220,255,${Math.max(0, rAlpha)})`;
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
