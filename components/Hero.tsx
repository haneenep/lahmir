"use client";
import { useEffect, useRef } from "react";
import HeroScene from "./HeroScene";

/**
 * Cinematic hero. The headline is set into the scene (it dissolves into the light on its last word),
 * the scene drifts softly with the mouse and scroll, and everything settles in on load.
 *
 * Performance: nothing runs per frame unless something changed. Scroll and pointer events only schedule a
 * single animation frame, the pointer easing stops once it settles, and the parallax moves pre-painted
 * layers with transforms (no CSS variables on the section, which used to force the whole SVG to repaint).
 * Touch screens skip the scene parallax entirely and only fade the copy.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Pause the light-trail animation while the hero is off screen.
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-off", !e.isIntersecting));
    io.observe(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();

    const grid = el.querySelector<HTMLElement>(".hero-grid");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const layers = fine ? Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"), (n) => ({ n, d: Number(n.dataset.depth) })) : [];
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0, sy = 0, scale = 1, lastSy = -1;

    // The SVG layers use viewBox 1600x900 with "slice", so one scene unit is this many screen pixels.
    const measure = () => { scale = Math.max(el.clientWidth / 1600, el.clientHeight / 900); };

    const render = () => {
      raf = 0;
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      if (Math.abs(tx - cx) < 0.002) cx = tx;
      if (Math.abs(ty - cy) < 0.002) cy = ty;
      if (grid && sy !== lastSy) {
        grid.style.opacity = String(Math.min(1, Math.max(0, 1.15 - sy / 620)));
        grid.style.transform = `translate3d(0, ${(sy * -0.06).toFixed(1)}px, 0)`;
      }
      lastSy = sy;
      for (const { n, d } of layers) {
        n.style.transform = `translate3d(${(cx * d * scale).toFixed(2)}px, ${((cy * d * 0.45 - sy * d * 0.012) * scale).toFixed(2)}px, 0)`;
      }
      if (cx !== tx || cy !== ty) raf = requestAnimationFrame(render); // keep easing only until the pointer settles
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(render); };

    const onScroll = () => {
      const v = Math.min(window.scrollY, window.innerHeight);
      if (v !== sy) { sy = v; kick(); } // far below the hero this stays clamped, so nothing is scheduled
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = (e.clientX / window.innerWidth - 0.5) * -2; ty = (e.clientY / window.innerHeight - 0.5) * -2;
      kick();
    };
    const onResize = () => { measure(); lastSy = -1; onScroll(); kick(); };

    measure(); onScroll(); kick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onResize); window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="hero dk relative isolate min-h-[100svh] overflow-hidden bg-[#04130F]">
      <div className="hero-scene absolute inset-0 -z-10"><HeroScene /></div>
      <div aria-hidden="true" className="hero-shade absolute inset-0 -z-10" />
      <div aria-hidden="true" className="hero-grain absolute inset-0 -z-10" />

      <div className="hero-grid relative mx-auto grid min-h-[100svh] w-[min(1360px,calc(100%-2.5rem))] grid-cols-12 grid-rows-[auto_1fr_auto] gap-x-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[112px] lg:pt-[128px]">
        <div className="hero-fade col-span-12 row-start-1 flex items-start justify-between gap-8 lg:col-span-12" style={{ ["--i" as string]: 6 }}>
          <div className="max-w-[25rem]">
            <p className="label !mb-4 !text-[.68rem] !tracking-[.34em] text-gold">Real Estate &amp; Transportation</p>
            <p className="text-[1.02rem] leading-[1.65] text-ivory/80">
              Driven by vision and built on trust, Lahmir Group brings together real estate development and transportation to create opportunities, connect destinations, and move businesses forward.
            </p>
          </div>
        </div>

        <h1 id="hero-title" className="hero-h1 col-span-12 row-start-3 mt-16 !font-serif lg:col-span-9">
          <span className="ln"><span style={{ ["--i" as string]: 0 }}>Building</span></span>
          <span className="ln"><span style={{ ["--i" as string]: 1 }}>What <em>Moves</em></span></span>
          <span className="ln"><span className="fadeout" style={{ ["--i" as string]: 2 }}>Tomorrow.</span></span>
        </h1>

        <aside className="hero-fade col-span-12 row-start-4 mt-10 lg:col-span-3 lg:col-start-10 lg:row-start-3 lg:mt-0 lg:self-end lg:pb-3" style={{ ["--i" as string]: 8 }} aria-label="The group">
          <ul className="mb-7 border-t border-ivory/25 text-[.95rem]">
            {[["01", "Real Estate Development"], ["02", "Transportation"]].map(([n, t]) => (
              <li key={n} className="flex items-baseline gap-4 border-b border-ivory/15 py-3">
                <span className="font-head text-[.68rem] font-semibold tracking-[.24em] text-gold">{n}</span><span className="text-ivory/90">{t}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href="#about" className="hero-cta hero-cta-solid">Explore Our Group<i aria-hidden="true" /></a>
            <a href="#divisions" className="hero-cta hero-cta-ghost">Discover Our Services</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
