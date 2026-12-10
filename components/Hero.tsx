"use client";
import { useEffect, useRef } from "react";
import HeroScene from "./HeroScene";

/**
 * Cinematic hero. The headline is set into the scene (it dissolves into the light on its last word),
 * the scene drifts softly with pointer and scroll, and everything settles in on load.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0, sy = 0;
    const loop = () => {
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      el.style.setProperty("--mx", cx.toFixed(3));
      el.style.setProperty("--my", cy.toFixed(3));
      el.style.setProperty("--sy", sy.toFixed(1));
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => { tx = (e.clientX / window.innerWidth - 0.5) * -2; ty = (e.clientY / window.innerHeight - 0.5) * -2; };
    const onScroll = () => { sy = Math.min(window.scrollY, window.innerHeight); };
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(loop); });
    io.observe(el);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("pointermove", onMove); window.removeEventListener("scroll", onScroll); };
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
