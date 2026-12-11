"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** Adds .is-off while the block is off screen so its CSS animations can pause (see globals.css). */
export default function PauseOffscreen({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-off", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} aria-hidden="true" className={className}>{children}</div>;
}
