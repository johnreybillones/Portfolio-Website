import { useEffect, useRef, useCallback } from 'react';

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  layer: number;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  life: number;
  maxLife: number;
}

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef<number>(0);

  const initStars = useCallback((width: number, height: number) => {
    const stars: Star[] = [];
    const counts = [140, 90, 45];
    for (let layer = 0; layer < 3; layer++) {
      for (let i = 0; i < counts[layer]; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: 0.4 + Math.random() * (layer === 2 ? 2.2 : layer === 1 ? 1.5 : 0.9),
          opacity: 0.25 + Math.random() * 0.75,
          twinkleSpeed: 0.4 + Math.random() * 2.5,
          twinkleOffset: Math.random() * Math.PI * 2,
          layer,
        });
      }
    }
    starsRef.current = stars;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars(canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    let lastShootingStarTime = 0;

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const mx = mouseRef.current.x - centerX;
      const my = mouseRef.current.y - centerY;
      const parallaxFactors = [6, 14, 26];

      for (const star of starsRef.current) {
        const px = centerX !== 0 ? (mx / centerX) * parallaxFactors[star.layer] : 0;
        const py = centerY !== 0 ? (my / centerY) * parallaxFactors[star.layer] : 0;
        const twinkle = Math.sin(time * 0.001 * star.twinkleSpeed + star.twinkleOffset);
        const opacity = star.opacity * (0.4 + 0.6 * twinkle);

        const sx = star.x + px;
        const sy = star.y + py;

        ctx.beginPath();
        ctx.arc(sx, sy, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 220, 255, ${Math.max(0, opacity)})`;
        ctx.fill();

        if (star.size > 1.3) {
          ctx.beginPath();
          ctx.arc(sx, sy, star.size * 3.5, 0, Math.PI * 2);
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, star.size * 3.5);
          grad.addColorStop(0, `rgba(0, 212, 255, ${Math.max(0, opacity) * 0.12})`);
          grad.addColorStop(1, 'rgba(0, 212, 255, 0)');
          ctx.fillStyle = grad;
          ctx.fill();
        }
      }

      // Shooting stars every ~3s
      if (time - lastShootingStarTime > 2500 + Math.random() * 1500) {
        lastShootingStarTime = time;
        shootingStarsRef.current.push({
          x: Math.random() * canvas.width * 0.8,
          y: Math.random() * canvas.height * 0.35,
          length: 90 + Math.random() * 130,
          speed: 10 + Math.random() * 8,
          angle: Math.PI / 4 + (Math.random() - 0.5) * 0.4,
          opacity: 1,
          life: 0,
          maxLife: 35 + Math.random() * 25,
        });
      }

      shootingStarsRef.current = shootingStarsRef.current.filter((s) => {
        s.life++;
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.opacity = 1 - s.life / s.maxLife;

        if (s.opacity <= 0) return false;

        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        grad.addColorStop(0, 'rgba(0, 212, 255, 0)');
        grad.addColorStop(0.6, `rgba(140, 200, 255, ${s.opacity * 0.4})`);
        grad.addColorStop(1, `rgba(220, 240, 255, ${s.opacity})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Bright head
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 240, 255, ${s.opacity * 0.8})`;
        ctx.fill();

        return true;
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [initStars]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.9 }}
    />
  );
}
