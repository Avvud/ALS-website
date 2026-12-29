import Image from "next/image";
import Link from "next/link";
import { contact, services } from "@/lib/content";
export default function Footer() {
  return (
    <>
      <footer className="foot">
        <div className="wrap foot-in">
          <p className="logo foot-logo"><Image src="/images/logo-mark.png" alt="" width={640} height={361}  sizes="140px" />
          <span>ALS Engineering</span></p>
          <nav aria-label="Services">{services.map((s) => <Link key={s.slug} href={`/${s.slug}`}>{s.name}</Link>)}</nav>
          <address>
            <a href={contact.map} target="_blank" rel="noreferrer">{contact.address.map((l) => <span key={l}>{l}</span>)}</a>
          </address>
          <div>
            <a href={contact.tel}>{contact.phoneLabel}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
        <p className="wrap legal">© {new Date().getFullYear()} ALS Engineering Pte Ltd</p>
      </footer>
      <div className="dock">
        <a href="#contact">Quote</a>
        <a href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
        <a href={contact.tel}>Call</a>
      </div>
    </>
  );
}
