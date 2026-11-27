import Link from "next/link";
import Image from "./Shot";

export default function ProjectCard({ p }) {
  const m = p.metrics?.[0];
  return (
    <Link href={`/work/${p.slug}`} className="card">
      <Image src={p.image} alt={p.title} label={p.title} />
      <span className="card-body">
        <span className="eyebrow">{p.category}</span>
        <span className="card-title">{p.title}</span>
        <span className="muted">{p.summary}</span>
        {m && (<span><strong className="card-metric">{m.value}</strong> {m.label}</span>)}
        <span className="card-link">Read the case study</span>
      </span>
    </Link>
  );
}
