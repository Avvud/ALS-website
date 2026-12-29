"use client";
import Image from "next/image";
import { useId, useState } from "react";
import { services } from "@/lib/content";

export default function Explorer({ service: first, all }: { service: string; all?: boolean }) {
  const [slug, setSlug] = useState(first);
  const [now, setNow] = useState(0);
  const [shot, setShot] = useState(0);
  const [under, setUnder] = useState(-1);
  const { items, itemsTitle } = services.find((s) => s.slug === slug)!;
  const id = useId();
  // A topic with no photo of its own keeps the last real photo on the stage.
  const shotFor = (i: number) => { while (i > 0 && !items[i].photo) i--; return items[i].photo ? i : items.findIndex((x) => x.photo); };
  const pick = (i: number) => {
    if (i === now) return setNow(-1);
    setNow(i);
    if (shotFor(i) !== shot) { setUnder(shot); setShot(shotFor(i)); }
  };
  const change = (to: string) => { if (to !== slug) { setSlug(to); setNow(0); setShot(0); setUnder(-1); } };
  const ask = (topic: string) => {
    window.dispatchEvent(new CustomEvent("als:quote", { detail: { service: slug, topic } }));
    document.getElementById("contact")?.scrollIntoView();
  };
  return (
    <section className="explorer concrete">
      <div className="wrap section explorer-in">
        <div>
          <h2>{itemsTitle}</h2>
          {all && (
            <>
              <p className="sub">Pick a service, then the part you need help with.</p>
              <div className="filters" role="group" aria-label="Choose a service">
                {services.map((s) => <button key={s.slug} aria-pressed={s.slug === slug} onClick={() => change(s.slug)}>{s.name}</button>)}
              </div>
            </>
          )}
          <div className="topics">
            {items.map((it, i) => (
              <div key={slug + it.title} className={`topic ${i === now ? "is-on" : ""}`}>
                <h3><button id={`${id}b${i}`} aria-expanded={i === now} aria-controls={`${id}p${i}`} onClick={() => pick(i)}>
                  {it.title}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                </button></h3>
                <div id={`${id}p${i}`} role="region" aria-labelledby={`${id}b${i}`} className="topic-body" inert={i !== now}>
                  <div>
                    {it.photo && <figure className="topic-photo"><Image src={it.photo.src} alt="" width={800} height={600} sizes="134vw" style={{ objectPosition: it.photo.pos }} /><figcaption>{it.photo.alt}</figcaption></figure>}
                    <p>{it.text}</p>
                    <button className="ask" onClick={() => ask(it.title)}>Ask for a quote on this</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="stage">
          {items.map((it, i) => it.photo && (
            <div key={slug + it.title} className={`shot ${i === shot ? "is-on" : i === under ? "is-under" : ""}`} aria-hidden={i !== shot}>
              <Image src={it.photo.src} alt="" fill sizes="max(50vw, 102vh)" style={{ objectPosition: it.photo.pos }} />
              <p>{it.photo.alt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
