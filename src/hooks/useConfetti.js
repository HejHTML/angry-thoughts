import { useCallback, useEffect, useRef } from "react";

const COLORS = ["#ff4d4d", "#ffb703", "#06d6a0", "#118ab2", "#ef476f", "#8338ec", "#ffd166"];

const createParticle = (x, y, vx, vy) => ({
  x,
  y,
  vx,
  vy,
  size: 6 + Math.random() * 8,
  rot: Math.random() * Math.PI * 2,
  vr: (Math.random() - 0.5) * 0.4,
  color: COLORS[Math.floor(Math.random() * COLORS.length)],
  life: 160 + Math.random() * 120,
});

export function useConfetti() {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const running = useRef(false);

  const loop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      running.current = false;
      return;
    }
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.current = particles.current.filter(
      (p) => p.y < canvas.height + 40 && p.life > 0
    );

    for (const p of particles.current) {
      p.vy += 0.25;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= 1;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    }

    if (particles.current.length) {
      requestAnimationFrame(loop);
    } else {
      running.current = false;
    }
  }, []);

  const explode = useCallback(
    (x, y) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      for (let i = 0; i < 120; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 4 + Math.random() * 12;
        particles.current.push(
          createParticle(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed - 4)
        );
      }

      for (let i = 0; i < 140; i++) {
        particles.current.push(
          createParticle(
            Math.random() * canvas.width,
            -20 - Math.random() * 200,
            (Math.random() - 0.5) * 4,
            2 + Math.random() * 4
          )
        );
      }

      if (!running.current) {
        running.current = true;
        requestAnimationFrame(loop);
      }
    },
    [loop]
  );

  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return { canvasRef, explode };
}
