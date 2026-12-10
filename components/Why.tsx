import Reveal from "./Reveal";

const why = [
  ["One trusted group", "Real estate and transportation under one brand and one point of contact."],
  ["Safety and compliance", "Full ADNOC compliance and safety-equipped vehicles in transport."],
  ["Experience since 2000", "Our transport arm has served Abu Dhabi’s oil and gas operations for 25+ years."],
  ["Long-term vision", "We plan and invest for the long term, not the quick return."],
];

export default function Why() {
  return (
    <section id="why" className="why dk relative isolate overflow-hidden py-[clamp(5rem,11vw,10rem)]">
      <div aria-hidden="true" className="trans-light absolute inset-0 -z-10" />
      <div className="mx-auto grid w-[min(1360px,calc(100%-2.5rem))] gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="label text-gold">Why LAHMIR</p>
            <h2 className="about-h2 !text-[clamp(2.8rem,7vw,6.6rem)]">Reasons to work <em>with us.</em></h2>
          </div>
        </Reveal>

        <ol className="lg:col-span-6 lg:col-start-7">
          {why.map(([t, d], i) => (
            <li key={t}>
              <Reveal>
                <div className="why-row">
                  <span className="why-n" aria-hidden="true">0{i + 1}</span>
                  <div>
                    <h3 className="about-h3 !mt-0">{t}</h3>
                    <p className="max-w-[28rem] text-[1.02rem] leading-relaxed text-ivory/72">{d}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
