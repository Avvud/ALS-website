"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { projects, services } from "@/lib/content";

/** Project photos hang from a steel beam; scrolling or dragging the rail makes them swing. */
export default function Gallery({ only, title = "Projects" }: { only?: string; title?: string }) {
  const [filter, setFilter] = useState(only ?? "all");
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDialogElement>(null), rail = useRef<HTMLUListElement>(null), bar = useRef<HTMLElement>(null);
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null);
  const list = projects.filter((p) => filter === "all" || p.service === filter);
  const cur = list[at] ?? list[0];

  useEffect(() => {
    const el = rail.current!, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, x = el.scrollLeft, angle = 0, speed = 0, last = 0;
    const tick = (t: number) => {
      const dt = Math.min(0.032, (t - last) / 1000 || 0.016), moved = el.scrollLeft - x;
      last = t; x = el.scrollLeft;
      speed += (-angle * 60 - speed * 4 + Math.max(-70, Math.min(70, moved)) * 9) * dt;
      angle = Math.max(-7, Math.min(7, angle + speed * dt * 6));
      el.style.setProperty("--swing", `${angle.toFixed(3)}deg`);
      if (Math.abs(angle) < 0.01 && Math.abs(speed) < 0.01 && !moved) { raf = 0; el.style.setProperty("--swing", "0deg"); return; }
      raf = requestAnimationFrame(tick);
    };
    const on = () => {
      const max = el.scrollWidth - el.clientWidth;
      bar.current?.style.setProperty("transform", `scaleX(${max > 0 ? Math.max(0.04, el.scrollLeft / max) : 1})`);
      if (!calm && !raf) { x = el.scrollLeft - 1; last = performance.now(); raf = requestAnimationFrame(tick); }
    };
    on();
    el.addEventListener("scroll", on, { passive: true });
    return () => { el.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [filter]);

  const choose = (f: string) => {
    const go = () => { setFilter(f); setAt(0); };
    rail.current!.scrollLeft = 0;
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(() => flushSync(go));
    else go();
  };
  const step = (d: number) => setAt((at + d + list.length) % list.length);
  const shift = (d: number) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <section className="gallery" id="projects">
      <div className="wrap gallery-top">
        <h2>{title}</h2>
        {!only && (
          <div className="filters" role="group" aria-label="Filter projects by service">
            {[{ slug: "all", name: "All" }, ...services].map((s) => (
              <button key={s.slug} aria-pressed={filter === s.slug} onClick={() => choose(s.slug)}>{s.name}</button>
            ))}
          </div>
        )}
      </div>
      <ul ref={rail} className="rail"
        onPointerDown={(e) => { if (e.pointerType === "mouse" && e.button === 0) drag.current = { x: e.clientX, from: rail.current!.scrollLeft, moved: false }; }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          if (!d.moved && Math.abs(e.clientX - d.x) > 5) { d.moved = true; rail.current!.setPointerCapture(e.pointerId); }
          if (d.moved) rail.current!.scrollLeft = d.from - (e.clientX - d.x);
        }}
        onPointerUp={() => { setTimeout(() => { drag.current = null; }); }} onPointerCancel={() => { drag.current = null; }}
        onClickCapture={(e) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); } }}>
        {list.map((p, i) => (
          <li key={p.src} style={{ viewTransitionName: `p${projects.indexOf(p)}`, "--r": p.w / p.h, "--k": 0.7 + ((i * 37) % 10) / 16 } as React.CSSProperties}>
            <div className="hang">
              <svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0 8 60M50 0l42 60" vectorEffect="non-scaling-stroke" /></svg>
              <button onClick={() => { setAt(i); box.current?.showModal(); }} aria-label={`Enlarge photo: ${p.alt}`}>
                <Image src={p.src} alt="" width={p.w} height={p.h} draggable={false} sizes={`(max-width: 860px) ${Math.round(Math.min(78, 44 * (p.w / p.h) * 2))}vw, ${Math.round(480 * (p.w / p.h))}px`} />
                <span>{p.alt}</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="wrap rail-nav">
        <div className="rail-bar"><i ref={bar} /></div>
        <button onClick={() => shift(-1)} aria-label="Earlier projects"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6" /></svg></button>
        <button onClick={() => shift(1)} aria-label="More projects"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg></button>
      </div>
      <dialog ref={box} className="viewer" aria-label="Project photo" onClick={(e) => { if (e.target === e.currentTarget) box.current?.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        <figure>
          <Image key={cur.src} src={cur.src} alt={cur.alt} width={cur.w} height={cur.h} sizes="90vw" quality={85} loading="eager" style={{ "--r": cur.w / cur.h } as React.CSSProperties} />
          <figcaption>
            <span aria-live="polite">{cur.alt}</span>
            <button onClick={() => step(-1)}>Previous</button>
            <button onClick={() => step(1)}>Next</button>
            <button onClick={() => box.current?.close()}>Close</button>
          </figcaption>
        </figure>
      </dialog>
    </section>
  );
}
