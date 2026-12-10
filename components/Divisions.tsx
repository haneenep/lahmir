import Reveal from "./Reveal";

const divisions = [
  { id: "real-estate", n: "01", t: "Real Estate", d: "Property for investors, tenants and buyers.", s: ["Property development", "Buying and selling", "Leasing", "Property management"] },
  { id: "transport-division", n: "02", t: "Transportation", d: "Transport for corporate and oil and gas clients.", s: ["Logistics", "Transport services", "Mobility solutions"] },
];

export default function Divisions() {
  return (
    <section id="divisions" className="divisions relative py-[clamp(5rem,11vw,10rem)]">
      <div className="mx-auto w-[min(1360px,calc(100%-2.5rem))]">
        <Reveal>
          <p className="label">Divisions</p>
          <h2 className="div-h2">Two divisions,<br /><em>one standard.</em></h2>
        </Reveal>

        <div className="mt-[clamp(3rem,7vw,6rem)] border-b border-forest/25">
          {divisions.map((x) => (
            <Reveal key={x.id}>
              <article id={x.id} className="div-row group grid gap-6 lg:grid-cols-12 lg:gap-8">
                <span className="font-head pt-3 text-[.72rem] font-semibold tracking-[.28em] text-gold-deep transition-colors duration-500 group-hover:text-gold lg:col-span-1">{x.n}</span>
                <div className="lg:col-span-6">
                  <h3 className="div-h3">{x.t}</h3>
                  <p className="mt-4 max-w-[26rem] text-[1.08rem] leading-relaxed opacity-80">{x.d}</p>
                </div>
                <ul className="div-list lg:col-span-5">
                  {x.s.map((i) => <li key={i}><span>{i}</span><i aria-hidden="true" /></li>)}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
