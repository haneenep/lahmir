"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/nav";

/** Fixed header, transparent over the hero, solid once scrolled, with logo, nav, gold CTA and an animated icon menu button (below 1024px). */
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onScroll = () => setScrolled(window.scrollY > 8);
    const onMq = () => mq.matches && setOpen(false);
    onScroll();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener("change", onMq);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("scroll", onScroll); mq.removeEventListener("change", onMq); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  const light = scrolled || open;
  const bar = "absolute h-0.5 w-5 bg-current transition-all duration-300";
  return (
    <header className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,color] duration-500 ${light ? "bg-ivory/95 text-forest shadow-[0_10px_30px_-18px_rgb(10_50_47/.55)] backdrop-blur-md" : "dk bg-transparent"}`}>
      <div className="mx-auto flex h-[76px] w-[min(1360px,calc(100%-2.5rem))] items-center justify-between">
        <a href="#top" aria-label="LAHMIR GROUP home" className="relative block h-[42px] w-[181px]">
          <Image src="/logo.png" width={560} height={130} priority alt="LAHMIR, Transportation & Real Estate" className={`absolute inset-0 h-[42px] w-auto transition-opacity duration-500 ${light ? "opacity-0" : "opacity-100"}`} />
          <Image src="/logo-green.png" width={560} height={130} priority alt="" aria-hidden="true" className={`absolute inset-0 h-[42px] w-auto transition-opacity duration-500 ${light ? "opacity-100" : "opacity-0"}`} />
        </a>
        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}
          className={`relative grid h-11 w-11 place-items-center border-2 transition-colors lg:hidden ${light ? "border-forest/60 hover:border-forest" : "border-ivory/70 hover:border-gold hover:text-gold"}`}>
          <span aria-hidden="true" className={`${bar} ${open ? "rotate-45" : "-translate-y-[7px]"}`} />
          <span aria-hidden="true" className={`${bar} ${open ? "scale-x-0 opacity-0" : ""}`} />
          <span aria-hidden="true" className={`${bar} ${open ? "-rotate-45" : "translate-y-[7px]"}`} />
        </button>
        <nav id="nav" aria-label="Main" onClick={() => setOpen(false)}
          className={`absolute inset-x-0 top-full flex max-h-[calc(100dvh-76px)] flex-col overflow-y-auto border-t border-gold/40 bg-ivory px-5 pb-8 pt-2 shadow-[0_30px_40px_-20px_rgb(0_0_0/.5)] transition duration-300 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"} lg:visible lg:static lg:max-h-none lg:translate-y-0 lg:flex-row lg:items-center lg:gap-9 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 lg:shadow-none`}>
          {NAV.map(([label, href]) => (
            <a key={href} href={href}
              className={`font-head relative border-b border-forest/15 py-4 text-lg font-semibold tracking-wide transition-colors hover:text-gold-deep ${light ? "" : "lg:hover:text-gold"} lg:border-0 lg:py-1 lg:text-[.78rem] lg:uppercase lg:tracking-[.14em] lg:after:absolute lg:after:inset-x-0 lg:after:-bottom-1 lg:after:h-0.5 lg:after:origin-left lg:after:scale-x-0 lg:after:bg-gold lg:after:transition-transform lg:hover:after:scale-x-100`}>{label}</a>
          ))}
          <a href="#contact" className={`btn ${light ? "btn-forest" : "btn-line"} mt-6 px-5 py-3 text-center lg:mt-0`}>Get in Touch</a>
        </nav>
      </div>
    </header>
  );
}
