import { approvals } from "@/lib/content";
export default function Approvals() {
  return (
    <ul className="approvals wrap" aria-label="Registrations and approvals">
      {approvals.map((a) => <li key={a}>{a}</li>)}
    </ul>
  );
}
