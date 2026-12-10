import Reveal from "./Reveal";

export default function Structure() {
  return (
    <section id="structure" className="structure relative overflow-hidden py-[clamp(5rem,11vw,10rem)]">
      <div className="mx-auto grid w-[min(1360px,calc(100%-2.5rem))] items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <p className="label">Group structure</p>
          <h2 className="div-h2 !text-[clamp(2.8rem,7vw,6.6rem)]">How the group is <em>organised.</em></h2>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <div role="group" aria-label="LAHMIR GROUP structure: Real Estate and Transportation (Bronze Way Transport Services)">
            <div className="org-root">
              <span className="font-head text-[.68rem] font-semibold uppercase tracking-[.3em] text-gold">The Group</span>
              <strong>LAHMIR GROUP</strong>
            </div>
            <div className="org-leaves">
              <div className="org-leaf">
                <span className="font-head text-[.68rem] font-semibold uppercase tracking-[.3em]">01</span>
                <strong>Real Estate</strong>
              </div>
              <div className="org-leaf">
                <span className="font-head text-[.68rem] font-semibold uppercase tracking-[.3em]">02</span>
                <strong>Transportation</strong>
                <small>Bronze Way Transport Services</small>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
