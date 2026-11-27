import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjects, getProject } from "@/lib/content";
import Shot from "@/components/Shot";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const all = getProjects();
  const i = all.findIndex((x) => x.slug === slug);
  const prev = all[i - 1];
  const next = all[i + 1];

  return (
    <article className="article">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> \ <Link href="/work">My Work</Link> \ {p.short}
      </nav>
      <span className="eyebrow">{p.category}</span>
      <h1 className="article-title">{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <p className="meta">
        <strong>Role:</strong> {p.role} &nbsp;|&nbsp; <strong>Timeline:</strong> {p.timeline} &nbsp;|&nbsp; <strong>Status:</strong> {p.status}
      </p>

      {p.metrics?.length > 0 && (
        <div className="grid grid-metrics">
          {p.metrics.map((m) => (
            <div key={m.label} className="metric">
              <span className="metric-value">{m.value}</span>
              <span className="muted">{m.label}</span>
            </div>
          ))}
        </div>
      )}

      {p.glance && (
        <div className="glance">
          <span className="eyebrow">At a glance</span>
          <div className="glance-row"><strong>Problem</strong><span>{p.glance.problem}</span></div>
          <div className="glance-row"><strong>What I built</strong><span>{p.glance.built}</span></div>
          <div className="glance-row"><strong>Result</strong><span>{p.glance.result}</span></div>
        </div>
      )}

      <Shot src={p.image} alt={p.title} label="Add a screenshot: set image in the project file" />

      <div className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />

      <p className="divider" aria-hidden="true">~</p>
      <div className="grid grid-2 pager">
        {prev ? (
          <Link href={`/work/${prev.slug}`} className="pager-card"><span className="eyebrow">Previous</span><strong>{prev.short}</strong></Link>
        ) : <span />}
        {next ? (
          <Link href={`/work/${next.slug}`} className="pager-card pager-next"><span className="eyebrow">Next</span><strong>{next.short}</strong></Link>
        ) : <span />}
      </div>
      <Link href="/work" className="strong-link center">All projects</Link>
    </article>
  );
}
