"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** Subtle scroll reveal. Content stays visible without JS and with reduced motion. */
export default function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already in view
    el.classList.add("rv-hide");
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.remove("rv-hide"); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`rv ${className}`}>{children}</div>;
}
