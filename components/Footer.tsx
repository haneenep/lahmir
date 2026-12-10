import Image from "next/image";
import { NAV } from "@/lib/nav";

export default function Footer() {
  return (
    <footer className="foot dk relative isolate overflow-hidden pb-[max(2rem,env(safe-area-inset-bottom))] pt-[clamp(4.5rem,9vw,8rem)]">
      <div aria-hidden="true" className="trans-light absolute inset-0 -z-10 opacity-70" />
      <div className="mx-auto w-[min(1360px,calc(100%-2.5rem))]">
        <p className="foot-line" aria-hidden="true">Building what <em>moves</em> tomorrow.</p>

        <div className="mt-[clamp(3rem,7vw,6rem)] grid gap-12 border-t border-ivory/25 pt-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Image src="/logo.png" width={560} height={130} alt="LAHMIR, Transportation & Real Estate" className="h-14 w-auto" />
            <p className="mt-6 max-w-[22rem] text-[.98rem] leading-relaxed text-ivory/70">Real estate and transportation, under one group. Abu Dhabi, UAE.</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-4 lg:col-start-7">
            <p className="font-head mb-4 text-[.68rem] font-semibold uppercase tracking-[.3em] text-gold">Explore</p>
            <ul>
              {NAV.map(([l, h]) => (
                <li key={h}><a href={h} className="foot-link">{l}<i aria-hidden="true" /></a></li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2 lg:col-start-11 lg:text-right">
            <p className="font-head mb-4 text-[.68rem] font-semibold uppercase tracking-[.3em] text-gold">Location</p>
            <p className="text-[.98rem] text-ivory/85">Abu Dhabi, UAE</p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/20 pt-6 text-[.9rem] text-ivory/70">
          <small className="text-[.9rem]">© 2026 LAHMIR GROUP. All rights reserved.</small>
          <a href="#top" className="font-head inline-flex items-center gap-3 text-[.7rem] font-semibold uppercase tracking-[.24em] text-ivory transition-colors hover:text-gold">Back to top<span aria-hidden="true" className="foot-up" /></a>
        </div>
      </div>
    </footer>
  );
}
