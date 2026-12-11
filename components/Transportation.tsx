import PauseOffscreen from "./PauseOffscreen";
import Reveal from "./Reveal";

const badges = ["Since 2000", "ADNOC Registered", "ICV Certified", "Full ADNOC Compliance"];
const fleet = ["4x4 desert SUVs", "Heavy-duty pickups", "Passenger buses"];
const safety = ["Desert kits", "Rollover cages", "Advanced safety systems", "Professionally trained drivers"];

/** Decorative highway band: the road from the hero, carried into this section. */
function RoadBand() {
  const lanes = [
    { d: "M-120 250 C 480 226 1020 150 1720 112", w: 2.4, c: "#FFF6DD", t: 8, delay: 0, rev: true },
    { d: "M-120 250 C 480 226 1020 150 1720 112", w: 2.4, c: "#FFF6DD", t: 8, delay: -3.4, rev: true },
    { d: "M-120 292 C 480 262 1020 170 1720 118", w: 2.2, c: "#F0A060", t: 11, delay: -1.5 },
    { d: "M-120 292 C 480 262 1020 170 1720 118", w: 2.2, c: "#F0A060", t: 11, delay: -6.5 },
  ];
  return (
    <svg aria-hidden="true" focusable="false" className="pointer-events-none h-full w-full" viewBox="0 0 1600 340" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tr-road" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#06201C" /><stop offset=".7" stopColor="#123A34" /><stop offset="1" stopColor="#3A5446" /></linearGradient>
        <linearGradient id="tr-fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="1" /><stop offset=".8" stopColor="#fff" stopOpacity=".7" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <path d="M-120 210 C 480 190 1020 128 1720 100 L1720 140 C 1020 190 480 330 -120 340 Z" fill="url(#tr-road)" />
      <path d="M-120 210 C 480 190 1020 128 1720 100" fill="none" stroke="#F3DCA8" strokeWidth="2.5" opacity=".8" />
      <path d="M-120 271 C 480 244 1020 160 1720 116" fill="none" stroke="#D9BC82" strokeWidth="2" strokeDasharray="38 46" opacity=".6" />
      <g fill="none" strokeLinecap="round" stroke="url(#tr-fade)">
        {lanes.map((l, i) => (
          <g key={i}>
            {/* Soft glow from stacked strokes instead of a blur filter re-run on every animation frame */}
            <path d={l.d} pathLength={1000} strokeWidth={l.w * 6} stroke={l.c} opacity=".12" className="trail" style={{ animationDelay: `${l.delay}s`, animationDuration: `${l.t}s`, animationDirection: l.rev ? "reverse" : "normal" }} />
            <path d={l.d} pathLength={1000} strokeWidth={l.w * 3} stroke={l.c} opacity=".28" className="trail" style={{ animationDelay: `${l.delay}s`, animationDuration: `${l.t}s`, animationDirection: l.rev ? "reverse" : "normal" }} />
            <path d={l.d} pathLength={1000} strokeWidth={l.w} stroke={l.c} className="trail" style={{ animationDelay: `${l.delay}s`, animationDuration: `${l.t}s`, animationDirection: l.rev ? "reverse" : "normal" }} />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function Transportation() {
  return (
    <section id="transportation" className="trans dk relative isolate overflow-hidden py-[clamp(5rem,11vw,10rem)]">
      <div aria-hidden="true" className="trans-light absolute inset-0 -z-10" />
      <div className="mx-auto w-[min(1360px,calc(100%-2.5rem))]">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-8">
            <p className="label text-gold">Transportation</p>
            <h2 className="about-h2 !text-[clamp(2.8rem,7.4vw,7rem)]">Powered by <em>Bronze Way</em> Transport Services</h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-[1.08rem] leading-[1.75] text-ivory/80">Bronze Way Transport Services is a trusted provider of specialised oil field transport in Abu Dhabi, serving oil and gas operations across the UAE since 2000. The same transport services also operate within LAHMIR GROUP.</p>
          </Reveal>
        </div>

        <Reveal>
          <ul aria-label="Credentials" className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-ivory/25 pt-6">
            {badges.map((b) => (
              <li key={b} className="font-head flex items-center gap-3 text-[.72rem] font-semibold uppercase tracking-[.2em] text-ivory/90">
                <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-gold" />{b}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <PauseOffscreen className="trans-road relative my-[clamp(2.5rem,6vw,5rem)] h-[clamp(150px,22vw,300px)] w-full"><RoadBand /></PauseOffscreen>

      <div className="mx-auto w-[min(1360px,calc(100%-2.5rem))]">
        <Reveal className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          {[["Fleet", fleet], ["Safety", safety]].map(([t, items], i) => (
            <div key={t as string} className={`border-t border-gold/60 pt-5 lg:col-span-4 ${i === 0 ? "lg:col-start-1" : ""}`}>
              <h3 className="about-h3 !mt-0">{t as string}</h3>
              <ul className="trans-list">{(items as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
          <div className="border-t border-gold/60 pt-5 lg:col-span-4">
            <h3 className="about-h3 !mt-0">Learn more</h3>
            <p className="mb-7 max-w-[22rem] text-[1.02rem] leading-relaxed text-ivory/75">Services, fleet and compliance details are on the Bronze Way website.</p>
            <a href="https://bronzewaytransport.com" target="_blank" rel="noopener noreferrer" className="hero-cta hero-cta-solid">Visit Bronze Way<i aria-hidden="true" /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
