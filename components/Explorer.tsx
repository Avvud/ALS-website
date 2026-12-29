"use client";
import Image from "next/image";
import { useId, useState } from "react";
import type { Item } from "@/lib/content";

export default function Explorer({ title, lead, items, service }: { title: string; lead?: string; items: Item[]; service: string }) {
  const [now, setNow] = useState(0);
  const [prev, setPrev] = useState(-1);
  const id = useId();
  // A topic with no photo of its own keeps the last real photo on the stage.
  const shotFor = (i: number) => { while (i > 0 && !items[i].photo) i--; return items[i].photo ? i : items.findIndex((x) => x.photo); };
  const shot = shotFor(now), under = prev < 0 ? -1 : shotFor(prev);
  const pick = (i: number) => { if (i !== now) { setPrev(now); setNow(i); } };
  const ask = (topic: string) => {
    window.dispatchEvent(new CustomEvent("als:quote", { detail: { service, topic } }));
    document.getElementById("contact")?.scrollIntoView();
  };
  return (
    <section className={"explorer concrete"}>
      <div className="wrap section explorer-in">
        <div>
          <h2>{title}</h2>
          {lead && <p className="sub">{lead}</p>}
          <div className="topics">
            {items.map((it, i) => (
              <div key={it.title} className={`topic ${i === now ? "is-on" : ""}`}>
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
            <div key={it.title} className={`shot ${i === shot ? "is-on" : i === under ? "is-under" : ""}`} aria-hidden={i !== shot}>
              <Image src={it.photo.src} alt="" fill sizes="max(50vw, 102vh)" style={{ objectPosition: it.photo.pos }} />
              <p>{it.photo.alt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
