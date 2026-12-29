"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contact, services } from "@/lib/content";

export default function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.classList.toggle("locked", open);
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  const known = path === "/" || services.some((s) => path === `/${s.slug}`);
  return (
    <header className={`head ${solid || open || !known ? "is-solid" : ""}`}>
      <div className="wrap head-in">
        <Link href="/" className="logo" aria-label="ALS Engineering, home">
          <Image src="/images/logo-mark.png" alt="" width={640} height={361} priority sizes="140px" />
          <span>ALS Engineering</span>
        </Link>
        <button ref={toggle} className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="menu" className={open ? "menu is-open" : "menu"} aria-label="Main">
          {services.map((s) => (
            <Link key={s.slug} href={`/${s.slug}`} aria-current={path === `/${s.slug}` ? "page" : undefined} onClick={() => setOpen(false)}>{s.name}</Link>
          ))}
          <Link href="/#projects" onClick={() => setOpen(false)}>Projects</Link>
          <a className="menu-side menu-wa" href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="menu-side" href={contact.tel}>{contact.phoneLabel}</a>
          <a className="menu-quote" href="#contact" onClick={() => setOpen(false)}>Request a quote</a>
        </nav>
      </div>
    </header>
  );
}
