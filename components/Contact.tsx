import ContactForm from "./ContactForm";
import Reveal from "./Reveal";

const ph = "border-b border-dashed border-gold-deep/70 text-ink/70";

export default function Contact() {
  return (
    <section id="contact" className="contact relative overflow-hidden py-[clamp(5rem,11vw,10rem)]">
      <div className="mx-auto grid w-[min(1360px,calc(100%-2.5rem))] gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <p className="label">Contact</p>
          <h2 className="div-h2 !text-[clamp(3rem,8vw,7.5rem)]">Get in <em>touch.</em></h2>
          <p className="mt-8 max-w-[24rem] text-[1.15rem] leading-relaxed">Tell us what you need and which division fits.</p>
          <dl className="contact-dl mt-12 max-w-[26rem]">
            <div><dt>Location</dt><dd>Abu Dhabi, UAE</dd></div>
            <div><dt>Phone</dt><dd><span className={ph}>[PLACEHOLDER +971 XX XXX XXXX]</span></dd></div>
            <div><dt>Email</dt><dd><span className={ph}>[PLACEHOLDER email address]</span></dd></div>
          </dl>
        </Reveal>

        <Reveal className="lg:col-span-6 lg:col-start-7">
          <div className="contact-card">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
