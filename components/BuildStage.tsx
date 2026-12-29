"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { contact, services } from "@/lib/content";
import type { BuildScene } from "@/lib/buildScene";

const by = (slug: string) => services.find((s) => s.slug === slug)!;
const chapters = [
  { key: "leak", name: "The problem", title: "It starts with a leak.", text: "Water sits on the roof, stains the walls and works its way in. Scroll to see how we put a building right.", slug: null },
  ...(["scaffolding", "waterproofing", "roofing-works", "reno-work"] as const).map((slug) => ({
    key: slug, name: by(slug).name, slug,
    title: { scaffolding: "We build safe access.", waterproofing: "We seal the roof.", "roofing-works": "We lay the new roof.", "reno-work": "We renew the walls." }[slug],
    text: by(slug).summary,
  })),
  { key: "done", name: "Handover", title: "Scaffold down. Water stays out.", text: "One contractor from the first inspection to the final clean-up.", slug: null },
];

export default function BuildStage() {
  const track = useRef<HTMLElement>(null), host = useRef<HTMLDivElement>(null), api = useRef<BuildScene | null>(null), bar = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  const [rain, setRain] = useState(true);
  const [state, setState] = useState<"wait" | "live" | "none">("wait");

  useEffect(() => {
    const el = track.current!, box = host.current!;
    let dead = false, started = false;
    const progress = () => {
      const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))) * 5;
      api.current?.setProgress(p);
      bar.current?.style.setProperty("--p", String(p / 5));
      setAt(Math.round(p));
    };
    const near = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting || started) return;
      started = true;
      try {
        const { createBuildScene } = await import("@/lib/buildScene");
        if (dead) return;
        api.current = createBuildScene(box, matchMedia("(prefers-reduced-motion: reduce)").matches);
        setState("live");
        progress();
        seen.observe(el);
      } catch { setState("none"); }
    }, { rootMargin: "120% 0px" });
    const seen = new IntersectionObserver(([e]) => api.current?.setActive(e.isIntersecting));
    near.observe(el);
    progress();
    addEventListener("scroll", progress, { passive: true });
    addEventListener("resize", progress);
    return () => { dead = true; near.disconnect(); seen.disconnect(); removeEventListener("scroll", progress); removeEventListener("resize", progress); api.current?.dispose(); api.current = null; };
  }, []);

  const go = (i: number) => {
    const el = track.current!;
    scrollTo({ top: el.getBoundingClientRect().top + scrollY + ((el.offsetHeight - innerHeight) * i) / 5 });
  };
  const drag = useRef<number | null>(null);

  return (
    <section ref={track} className="build" aria-label="How ALS repairs a building">
      <div className="build-pin">
        <div ref={host} className={`build-scene ${state}`}
          onPointerDown={(e) => { drag.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (drag.current === null) return; api.current?.turn((drag.current - e.clientX) * 0.006); drag.current = e.clientX; }}
          onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
          {state === "none" && <Image src="/images/scaffold-tower.jpg" alt="" fill sizes="100vw" />}
        </div>
        <div className="wrap build-in">
          <div className="chapters">
            {chapters.map((c, i) => (
              <article key={c.key} className={i === at ? "is-on" : i < at ? "is-past" : ""} inert={i !== at}>
                <h2>{c.title}</h2>
                <p>{c.text}</p>
                {c.slug && <Link className="btn btn-hi" href={`/${c.slug}`}>See {c.name.toLowerCase()}</Link>}
                {c.key === "done" && <div className="actions"><a className="btn btn-hi" href="#contact">Request a quote</a><a className="btn btn-white" href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></div>}
              </article>
            ))}
          </div>
          <div className="build-tools">
            <nav ref={bar} className="lift" aria-label="Stages of the job">
              {chapters.map((c, i) => <button key={c.key} aria-current={i === at ? "step" : undefined} onClick={() => go(i)}>{c.name}</button>)}
            </nav>
            {state === "live" && (
              <div className="scene-tools">
                <span>Drag to look around</span>
                <button className="turn" aria-label="Look from the left" onClick={() => api.current?.turn(-0.12)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6" /></svg></button>
                <button className="turn" aria-label="Look from the right" onClick={() => api.current?.turn(0.12)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg></button>
                <button className="rain" onClick={() => { api.current?.setRain(!rain); setRain(!rain); }}>{rain ? "Stop the rain" : "Start the rain"}</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
