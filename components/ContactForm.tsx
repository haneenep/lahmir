"use client";
import { useState, type FormEvent } from "react";

const field = "font-sans font-normal normal-case tracking-normal w-full rounded-none border-0 border-b border-forest/40 bg-transparent px-0 py-3 text-[1.05rem] text-ink transition-colors focus:border-forest";
const lab = "font-head grid gap-1 text-[.68rem] font-semibold uppercase tracking-[.26em] text-forest";

export default function ContactForm() {
  const [state, setState] = useState<{ kind: "idle" | "sending" | "ok" | "error"; msg: string }>({ kind: "idle", msg: "" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.checkValidity()) { f.reportValidity(); setState({ kind: "error", msg: "Please complete name, a valid email and your message." }); return; }
    setState({ kind: "sending", msg: "Sending…" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(f))) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error);
      f.reset();
      setState({ kind: "ok", msg: "Thank you. Your message has been sent and we will reply shortly." });
    } catch (err) {
      setState({ kind: "error", msg: (err as Error).message || "Something went wrong. Please try again." });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-7">
      <label className={lab}>Name<input name="name" autoComplete="name" required maxLength={120} className={field} /></label>
      <label className={lab}>Email<input type="email" name="email" autoComplete="email" required className={field} /></label>
      <label className={lab}>Interest
        <select name="interest" className={field}><option>Real Estate</option><option>Transportation</option><option>Other</option></select>
      </label>
      <label className={lab}>Message<textarea name="message" required maxLength={5000} className={`${field} min-h-32 resize-y`} /></label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <button type="submit" disabled={state.kind === "sending"} className="form-cta">{state.kind === "sending" ? "Sending…" : "Send Message"}</button>
      <p role="status" aria-live="polite" className={`font-semibold ${state.kind === "error" ? "text-red-800" : "text-forest"}`}>{state.msg}</p>
    </form>
  );
}
