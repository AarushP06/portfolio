"use client";

import { useEffect, useRef } from "react";

type Ping = { x: number; y: number; t: number; strength: number }; // y is in grid space (moves with scroll)

type Props = {
  /** px between dots */
  gap?: number;
  /** how far the cursor's glow reaches, in px */
  radius?: number;
  /** fire a soft ping every few seconds when idle */
  idlePings?: boolean;
  /** how fast the grid scrolls relative to the page (0 = fixed, 1 = same speed) */
  parallax?: number;
};

const ACCENT = [74, 222, 128]; // matches --color-accent

/**
 * A dot grid that reacts to the pointer: dots near the cursor glow and move aside,
 * and a click sends a "ping" ring across the grid. Fills its parent (which must be
 * position: relative). Draws nothing extra when the user prefers reduced motion.
 */
export default function InteractiveGrid({ gap = 30, radius = 180, idlePings = true, parallax = 0.6 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let dots: { x: number; y: number; ox: number; oy: number }[] = [];
    const mouse = { x: -9999, y: -9999, inside: false };
    const pings: Ping[] = [];
    let raf = 0;
    let visible = true;
    let lastIdle = performance.now();
    let lastScroll = window.scrollY * parallax;
    let boost = 0;
    let lastRaw = window.scrollY;
    let vel = 0; // smoothed scroll velocity, px per frame (negative = scrolling up)

    const layout = () => {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      // one extra row above and below so rows can wrap while scrolling
      for (let y = gap / 2 - gap; y < h + gap; y += gap)
        for (let x = gap / 2; x < w; x += gap) dots.push({ x, y, ox: 0, oy: 0 });
    };

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, inside: e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom };
    };

    const onMove = (e: PointerEvent) => {
      const p = local(e);
      mouse.x = p.x;
      mouse.y = p.y;
      mouse.inside = p.inside;
    };

    const onDown = (e: PointerEvent) => {
      const p = local(e);
      if (!p.inside) return;
      // don't ping when the click was meant for a link, button or the terminal
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, [data-no-ping]")) return;
      pings.push({ x: p.x, y: p.y + window.scrollY * parallax, t: performance.now(), strength: 1 });
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);

      // the grid drifts with the page; scrolling fast makes the cursor's glow stronger
      const scroll = window.scrollY * parallax;
      const shift = ((scroll % gap) + gap) % gap;
      const speed = Math.abs(scroll - lastScroll);
      lastScroll = scroll;
      boost += (Math.min(speed / 18, 1) - boost) * 0.2;
      const raw = window.scrollY;
      vel += (raw - lastRaw - vel) * 0.25;
      lastRaw = raw;
      if (Math.abs(vel) < 0.05) vel = 0;
      // while scrolling, every dot stretches into a streak pointing the way you scroll
      const streak = Math.max(-28, Math.min(28, vel * 2.2));
      const moving = Math.abs(streak) > 0.6;
      const reach = radius * (1 + boost * 0.2);

      if (idlePings && now - lastIdle > 3800) {
        lastIdle = now;
        pings.push({ x: Math.random() * w, y: Math.random() * h + scroll, t: now, strength: 0.45 });
      }
      for (let i = pings.length - 1; i >= 0; i--) if (now - pings[i].t > 2600) pings.splice(i, 1);

      for (const d of dots) {
        const by = d.y - shift;
        let glow = 0;
        let tx = 0;
        let ty = 0;

        if (mouse.inside) {
          const dx = d.x - mouse.x;
          const dy = by - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < reach) {
            const f = 1 - dist / reach;
            glow = Math.max(glow, Math.min(1, f * f * (1 + boost * 0.3)));
            const push = f * 10;
            tx += (dx / (dist || 1)) * push;
            ty += (dy / (dist || 1)) * push;
          }
        }

        for (const p of pings) {
          const age = now - p.t;
          const ring = age * 0.55; // px per ms
          const dist = Math.hypot(d.x - p.x, by - (p.y - scroll));
          const band = Math.abs(dist - ring);
          if (band < 26) {
            const fade = 1 - age / 2600;
            glow = Math.max(glow, (1 - band / 26) * fade * p.strength);
          }
        }

        // ease the offset so dots drift back smoothly
        d.ox += (tx - d.ox) * 0.15;
        d.oy += (ty - d.oy) * 0.15;

        const size = 1.5 + glow * 2;
        if (glow > 0.02) {
          ctx.fillStyle = `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},${0.15 + glow * 0.85})`;
        } else {
          ctx.fillStyle = "rgba(215,222,228,0.16)";
        }
        const px = d.x + d.ox;
        const py = by + d.oy + streak * 0.35; // dots lead slightly in the scroll direction
        if (moving) {
          const len = streak * (0.5 + glow * 0.5);
          ctx.globalAlpha = Math.min(0.35, Math.abs(streak) / 40);
          ctx.fillRect(px - size / 2, Math.min(py, py + len), size * 0.7, Math.abs(len) + size);
          ctx.globalAlpha = 1;
        }
        ctx.fillRect(px - size / 2, py - size / 2, size, size);
      }

      // faint lines from the cursor to the nearest lit dots, like a network map
      if (mouse.inside) {
        ctx.strokeStyle = `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},0.18)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        let links = 0;
        for (const d of dots) {
          if (links >= 6) break;
          const by = d.y - shift;
          const dist = Math.hypot(d.x - mouse.x, by - mouse.y);
          if (dist < gap * 1.6) {
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(d.x + d.ox, by + d.oy + streak * 0.35);
            links++;
          }
        }
        ctx.stroke();
      }

      if (visible) raf = requestAnimationFrame(draw);
    };

    layout();
    if (reduce) {
      // static, quiet grid
      ctx.fillStyle = "rgba(215,222,228,0.16)";
      for (const d of dots) ctx.fillRect(d.x - 0.5, d.y - 0.5, 1, 1);
      return;
    }

    const ro = new ResizeObserver(layout);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was) raf = requestAnimationFrame(draw);
    });
    io.observe(host);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [gap, radius, idlePings, parallax]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 z-0" />;
}
