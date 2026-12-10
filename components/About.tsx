import Reveal from "./Reveal";

const values = [
  ["Trust", "Clear dealings, kept commitments."],
  ["Safety", "Safe people, vehicles and sites."],
  ["Growth", "Steady, sustainable progress."],
  ["Long-term vision", "Built to last."],
];
const facts = [["2000", "Transport operations since"], ["25+", "Years serving Abu Dhabi"], ["2", "Divisions, one standard"]];
const rise = ["lg:mt-24", "lg:mt-16", "lg:mt-8", "lg:mt-0"]; // rising steps, echoing the logo

export default function About() {
  return (
    <section id="about" className="about dk relative isolate overflow-hidden py-[clamp(5rem,11vw,10rem)]">
      <div aria-hidden="true" className="about-light absolute inset-0 -z-10" />
      <svg aria-hidden="true" className="pointer-events-none absolute -right-10 top-0 -z-10 h-full w-[60%] opacity-70" viewBox="0 0 600 900" preserveAspectRatio="none">
        <defs><linearGradient id="ab-line" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#B8975A" stopOpacity="0" /><stop offset=".6" stopColor="#B8975A" stopOpacity=".55" /><stop offset="1" stopColor="#F3DCA8" stopOpacity=".9" /></linearGradient></defs>
        <path d="M-40 900 L640 120" stroke="url(#ab-line)" strokeWidth="1.2" fill="none" />
      </svg>

      <div className="mx-auto w-[min(1360px,calc(100%-2.5rem))]">
        <Reveal>
          <p className="label text-gold">About LAHMIR</p>
          <h2 className="about-h2">One group,<br /><em>two sectors.</em></h2>
        </Reveal>

        <div className="mt-[clamp(3rem,7vw,6rem)] grid gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="space-y-5 text-[1.08rem] leading-[1.75] text-ivory/80 lg:col-span-5">
            <p className="text-[1.3rem] leading-[1.55] text-ivory">LAHMIR GROUP is an Abu Dhabi-based parent group operating in two sectors under one brand: Real Estate and Transportation.</p>
            <p>Each division has its own focus, and both follow the same standards. Property and transport grow together. People need places to live and work, and dependable ways to move between them.</p>
            <p>Bringing both under one group lets us plan for the whole picture.</p>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7">
            <dl className="grid grid-cols-3 border-t border-ivory/25">
              {facts.map(([n, l]) => (
                <div key={l} className="border-r border-ivory/15 py-6 pr-3 last:border-r-0 sm:pr-6 [&:not(:first-child)]:pl-3 sm:[&:not(:first-child)]:pl-6">
                  <dt className="about-num">{n}</dt>
                  <dd className="mt-3 text-[.78rem] leading-snug text-ivory/65 sm:text-sm">{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal className="mt-[clamp(4rem,9vw,8rem)] grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(([t, d], i) => (
            <div key={t} className={`about-val border-t border-gold/60 pt-5 ${rise[i]}`}>
              <span className="font-head text-[.7rem] font-semibold tracking-[.28em] text-gold">0{i + 1}</span>
              <h3 className="about-h3">{t}</h3>
              <p className="max-w-[18rem] text-[.98rem] leading-relaxed text-ivory/70">{d}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
