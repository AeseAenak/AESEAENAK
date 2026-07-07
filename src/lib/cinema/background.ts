/* Background subsystem: floating dust canvas + spotlight that follows cursor */
import { gsap } from "gsap";

export function initBackground(reducedMotion: boolean) {
  const canvas = document.querySelector<HTMLCanvasElement>("[data-dust-canvas]");
  const spotlight = document.querySelector<HTMLElement>("[data-spotlight]");
  const cleanups: Array<() => void> = [];

  /* ---------- DUST PARTICLES ---------- */
  if (canvas) {
    const ctx = canvas.getContext("2d", { alpha: true });
    if (ctx) {
      let w = 0;
      let h = 0;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      const COUNT = reducedMotion ? 26 : window.innerWidth < 700 ? 44 : 78;
      const particles: {
        x: number; y: number; r: number; vx: number; vy: number;
        a: number; tw: number; hue: string;
      }[] = [];

      const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = canvas.clientWidth;
        h = canvas.clientHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener("resize", resize);
      cleanups.push(() => window.removeEventListener("resize", resize));

      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.8 + 0.4,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -(Math.random() * 0.22 + 0.05),
          a: Math.random() * 0.5 + 0.1,
          tw: Math.random() * Math.PI * 2,
          hue: Math.random() > 0.6 ? "79,200,220" : Math.random() > 0.5 ? "232,85,48" : "246,242,234",
        });
      }

      let running = true;
      let rafId = 0;
      const onVis = () => {
        running = !document.hidden;
        if (running && !rafId) loop();
      };
      document.addEventListener("visibilitychange", onVis);
      cleanups.push(() => document.removeEventListener("visibilitychange", onVis));

      const loop = () => {
        if (!running) { rafId = 0; return; }
        ctx.clearRect(0, 0, w, h);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.tw += 0.02;
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          const flicker = 0.6 + Math.sin(p.tw) * 0.4;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.hue}, ${p.a * flicker})`;
          ctx.shadowBlur = 6;
          ctx.shadowColor = `rgba(${p.hue}, ${p.a * flicker})`;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
        rafId = requestAnimationFrame(loop);
      };
      loop();
      cleanups.push(() => { running = false; if (rafId) cancelAnimationFrame(rafId); });
    }
  }

  /* ---------- SPOTLIGHT ---------- */
  if (spotlight) {
    const xTo = gsap.quickTo(spotlight, "x", { duration: 1.1, ease: "power3.out" });
    const yTo = gsap.quickTo(spotlight, "y", { duration: 1.1, ease: "power3.out" });
    const rotTo = gsap.quickTo(spotlight, "rotation", { duration: 2.4, ease: "power2.out" });

    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      xTo((e.clientX - cx) * 0.5);
      yTo((e.clientY - cy) * 0.4);
      rotTo((e.clientX - cx) / 60);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    cleanups.push(() => window.removeEventListener("mousemove", onMove));

    if (!reducedMotion) {
      const drift = gsap.to(spotlight, {
        x: "+=40",
        y: "+=30",
        duration: 9,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
      cleanups.push(() => drift.kill());
    }
  }

  return () => cleanups.forEach((c) => c());
}
