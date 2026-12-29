"use client";
import { useEffect, useRef, useState } from "react";
import { contact, services } from "@/lib/content";

type Errors = Partial<Record<"name" | "reach" | "message", string>>;

export default function Enquiry({ service }: { service?: string }) {
  const [picked, setPicked] = useState<string[]>(service ? [service] : []);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<{ via: string; href: string } | null>(null);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ service: string; topic: string }>).detail;
      setPicked((p) => (p.includes(d.service) ? p : [...p, d.service]));
      setMessage((m) => (m.trim() ? m : `I need help with: ${d.topic}. `));
    };
    window.addEventListener("als:quote", on);
    return () => window.removeEventListener("als:quote", on);
  }, []);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value ?? "email";
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const err: Errors = {};
    if (!get("name")) err.name = "Enter your name so we know who to reply to.";
    if (!/@.+\.|\d{4}\s?\d{4}/.test(get("reach"))) err.reach = "Enter a phone number or an email address, for example 9123 4567.";
    if (!get("message")) err.message = "Tell us briefly what needs doing.";
    setErrors(err);
    setSent(null);
    const first = Object.keys(err)[0];
    if (first) { form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus(); return; }
    const names = services.filter((s) => picked.includes(s.slug)).map((s) => s.name).join(", ");
    const body = [`Name: ${get("name")}`, `Contact: ${get("reach")}`, `Building: ${get("building")}`, names ? `Services: ${names}` : null, "", get("message")].filter((x) => x !== null).join("\n");
    const href = via === "whatsapp"
      ? `${contact.whatsapp}?text=${encodeURIComponent(`Quote request\n${body}`)}`
      : `mailto:${contact.email}?subject=${encodeURIComponent(`Quote request${names ? `: ${names}` : ""}`)}&body=${encodeURIComponent(body)}`;
    if (via === "whatsapp") window.open(href, "_blank", "noopener"); else window.location.href = href;
    setSent({ via, href });
  };
  const bad = (k: keyof Errors) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `e-${k}` : undefined });

  return (
    <section className="enquiry concrete" id="contact">
      <div className="wrap section enquiry-in">
        <div className="enquiry-copy">
          <h2>Tell us about your building</h2>
          <p>Request a quote with the form, or contact us directly.</p>
          <div className="direct">
            <a href={contact.whatsapp} target="_blank" rel="noreferrer"><span>WhatsApp</span>{contact.phoneLabel}</a>
            <a href={contact.tel}><span>Call</span>{contact.phoneLabel}</a>
            <a href={`mailto:${contact.email}`}><span>Email</span>{contact.email}</a>
            <a href={contact.map} target="_blank" rel="noreferrer"><span>Office</span>{contact.address.join(", ")}</a>
          </div>
          <p className="jobs">Want to join the team? Send your resume and cover letter to <a href={`mailto:${contact.email}?subject=Job%20application`}>{contact.email}</a>.</p>
        </div>
        <form ref={form} onSubmit={submit} noValidate>
          <fieldset>
            <legend>What do you need?</legend>
            <div className="chips">
              {services.map((s) => (
                <label key={s.slug}>
                  <input type="checkbox" checked={picked.includes(s.slug)} onChange={() => setPicked((p) => (p.includes(s.slug) ? p.filter((x) => x !== s.slug) : [...p, s.slug]))} />
                  <span>{s.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="field">Name<input name="name" autoComplete="name" {...bad("name")} />{errors.name && <em id="e-name">{errors.name}</em>}</label>
          <label className="field">Phone or email<input name="reach" {...bad("reach")} />{errors.reach && <em id="e-reach">{errors.reach}</em>}</label>
          <label className="field">Type of building
            <select name="building" defaultValue="Residential"><option>Residential</option><option>Commercial</option><option>Industrial</option></select>
          </label>
          <label className="field">What needs doing?<textarea name="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} {...bad("message")} />{errors.message && <em id="e-message">{errors.message}</em>}</label>
          <div className="actions">
            <button className="btn btn-navy" name="via" value="whatsapp">Send by WhatsApp</button>
            <button className="btn btn-outline" name="via" value="email">Send by email</button>
          </div>
          <p className="status" role="status">
            {sent && <>Your request is written out in {sent.via === "whatsapp" ? "WhatsApp" : "your email app"}. Press send there to reach us. <a href={sent.href} target="_blank" rel="noreferrer">Open it again</a></>}
          </p>
        </form>
      </div>
    </section>
  );
}
