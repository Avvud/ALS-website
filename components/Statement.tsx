import Image from "next/image";
const line = "In 10+ years we have completed 500+ projects for 150+ satisfied clients: finding leaks, building the access to reach them, and leaving roofs, walls and rooms properly finished.";
export default function Statement() {
  const words = line.split(" ");
  return (
    <section className="concrete statement"><div className="section wrap">
      <p style={{ "--n": words.length } as React.CSSProperties}>
        {words.map((w, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{w} </span>)}
      </p>
      <div className="clients">
        <span>Clients include</span>
        <Image src="/images/client-richfield.png" alt="Richfield" width={205} height={73} />
        <Image src="/images/client-anytime-fitness.jpg" alt="Anytime Fitness" width={500} height={281} sizes="180px" />
      </div>
    </div></section>
  );
}
