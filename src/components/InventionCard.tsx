/*
 * Purpose: Reusable card for presenting an invention, its date, and its impact.
 */
import { Lightbulb } from "lucide-react";

export type Invention = {
  name: string;
  year: string;
  detail: string;
  impact: string;
};

type InventionCardProps = {
  item: Invention;
};

function InventionCard({ item }: InventionCardProps) {
  return (
    <article className="invention-card">
      <div className="card-icon"><Lightbulb size={22} /></div>
      <p className="eyebrow">{item.year}</p>
      <h3>{item.name}</h3>
      <p>{item.detail}</p>
      <div className="impact"><strong>Why it matters:</strong> {item.impact}</div>
    </article>
  );
}

export default InventionCard;