import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Approvals from "@/components/Approvals";
import Enquiry from "@/components/Enquiry";
import Explorer from "@/components/Explorer";
import Gallery from "@/components/Gallery";
import Process from "@/components/Process";
import { contact, services } from "@/lib/content";

type Props = { params: Promise<{ service: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ service: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await params;
  const s = services.find((x) => x.slug === service);
  return s ? { title: s.title, description: s.description, alternates: { canonical: `/${s.slug}` } } : {};
}

export default async function ServicePage({ params }: Props) {
  const { service } = await params;
  const s = services.find((x) => x.slug === service);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);
  return (
    <>
      <section className="hero hero-service">
        <div className="hero-photos">
          <Image src={s.hero.src} alt={s.hero.alt} fill priority sizes={s.slug === "scaffolding" ? "max(100vw, 223vh)" : "max(100vw, 134vh)"} quality={85} style={{ objectPosition: s.hero.pos }} className="settle" />
        </div>
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1>{s.title}</h1>
            <p>{s.summary}</p>
            <div className="actions">
              <a className="btn btn-hi" href="#contact">Request a quote</a>
              <a className="btn btn-line in-dock" href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="btn btn-line in-dock" href={contact.tel}>Call</a>
            </div>
          </div>
        </div>
      </section>
      <Approvals />
      <section className="section wrap intro"><p className="lead">{s.intro}</p></section>
      <Explorer title={s.itemsTitle} items={s.items} service={s.slug} />
      <Process title={s.processTitle} steps={s.process} ordered={s.slug !== "waterproofing"} />
      <Gallery only={s.slug} title={`${s.name} projects`} />
      <nav className="others wrap" aria-label="Other services">
        {others.map((o) => (
          <Link key={o.slug} href={`/${o.slug}`}>
            <Image src={o.panel.src} alt="" width={160} height={120} sizes="160px" />
            <span>{o.name}</span>
          </Link>
        ))}
      </nav>
      <Enquiry service={s.slug} />
    </>
  );
}
