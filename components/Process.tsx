import type { Step } from "@/lib/content";
export default function Process({ title, steps, ordered }: { title: string; steps: Step[]; ordered: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <section className="process">
      <div className="wrap section">
        <h2>{title}</h2>
        <Tag>
          {steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
        </Tag>
      </div>
    </section>
  );
}
