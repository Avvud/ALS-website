"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { contact, services } from "@/lib/content";
import Approvals from "./Approvals";

const HOLD = 6000;

export default function HeroStage() {
  const [now, setNow] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [rest, setRest] = useState(false);

  const show = (i: number) => {
    if (i === now) return;
    setPrev(now);
    setNow(i);
  };
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const t = setTimeout(() => { setRest(true); }, 1200);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!playing || held) return;
    const t = setTimeout(() => show((now + 1) % services.length), HOLD);
    return () => clearTimeout(t);
  });

  const running = playing && !held;
  return (
    <div className="first">
      <section className="hero" aria-label="ALS Engineering">
        <div className="hero-photos">
          {services.map((s, i) => (
            (i === 0 || rest) && (
              <div key={s.slug} className={`shot ${i === now ? (prev < 0 ? "is-on is-first" : "is-on") : i === prev ? "is-under" : ""}`} aria-hidden={i !== now}>
                <Image src={s.hero.src} alt={s.hero.alt} fill priority={i === 0} loading={i === 0 ? undefined : "eager"} sizes={s.slug === "scaffolding" ? "max(100vw, 223vh)" : "max(100vw, 134vh)"} quality={85} style={{ objectPosition: s.hero.pos }} />
              </div>
            )
          ))}
        </div>
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>Protecting Singapore’s buildings from the roof down.</h1>
            <p>Waterproofing, scaffolding, roofing and renovation by one contractor.</p>
            <div className="actions">
              <a className="btn btn-hi" href="#contact">Request a quote</a>
              <a className="btn btn-white in-dock" href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="btn btn-line in-dock" href={contact.tel}>Call</a>
            </div>
          </div>
          <div className="picker" onMouseLeave={() => setHeld(false)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}>
            {services.map((s, i) => (
              <Link key={s.slug} href={`/${s.slug}`} className={i === now ? "is-on" : ""}
                onMouseEnter={() => { setHeld(true); show(i); }} onFocus={(e) => { if (e.target.matches(":focus-visible")) { setHeld(true); show(i); } }}>
                <i key={`${now === i}-${running}`} className={i === now ? (running ? "run" : "full") : ""} style={{ animationDuration: `${HOLD}ms` }} />
                {s.name}
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
              </Link>
            ))}
            <button className="pause" onClick={() => setPlaying(!playing)}>{playing ? "Pause photos" : "Play photos"}</button>
          </div>
        </div>
      </section>
      <Approvals />
    </div>
  );
}
