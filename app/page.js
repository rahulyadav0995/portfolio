import Link from "next/link";
import { site, getProjects } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  const projects = getProjects();
  return (
    <div className="page">
      <section id="about" className="hero">
        <div className="stack">
          <span className="eyebrow">{site.role}</span>
          <h1 className="hero-title">{site.headline}</h1>
          <p className="lead">{site.intro}</p>
          <div className="row">
            <Link href="/work" className="btn btn-dark">See my work</Link>
            <a href={site.linkedin} className="btn btn-outline" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        {site.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="photo" src={site.photo} alt={site.name} />
        ) : (
          <span className="photo photo-empty">Add your photo in content/site.json</span>
        )}
      </section>

      <section className="stack">
        <span className="eyebrow">Highlights from my projects</span>
        <div className="grid grid-4">
          {site.highlights.map((h) => (
            <Link key={h.label} href={`/work/${h.project}`} className="highlight">
              <span className="highlight-value">{h.value}</span>
              <span className="muted">{h.label}</span>
              <span className="card-link small">See how</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="stack">
        <div className="section-head">
          <h2>Products I've built</h2>
          <Link href="/work" className="strong-link">All case studies</Link>
        </div>
        <div className="grid grid-2">
          {projects.map((p) => <ProjectCard key={p.slug} p={p} />)}
        </div>
      </section>

      <section id="approach" className="split">
        <div className="stack">
          <h2>How I work</h2>
          <p className="muted">Tools I use: {site.tools}</p>
        </div>
        <div>
          {site.approach.map((a) => (
            <div key={a.title} className="line-item">
              <strong>{a.title}</strong>
              <span className="muted">{a.text}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="certs" className="split">
        <h2>Certifications</h2>
        <ul className="plain-list">
          {site.certifications.map((c) => (
            <li key={c.title} className="line-item line-row">
              <strong>{c.url ? <a href={c.url} target="_blank" rel="noreferrer">{c.title}</a> : c.title}</strong>
              <span className="muted">{c.issuer}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="contact">
        <h2>Let's work together</h2>
        <p className="muted">Hiring for an AI product role, or need help with a project? Leave your details and I'll get back to you.</p>
        {site.contactFormEndpoint ? (
          <form className="form" action={site.contactFormEndpoint} method="POST">
            <label>Your name<input name="name" type="text" required /></label>
            <label>Email address<input name="email" type="email" required /></label>
            <label className="full">What's it about?<textarea name="message" rows={4} required /></label>
            <button type="submit" className="btn btn-dark">Send</button>
          </form>
        ) : (
          <div className="row">
            <a href={site.linkedin} className="btn btn-dark" target="_blank" rel="noreferrer">Message me on LinkedIn</a>
          </div>
        )}
      </section>
    </div>
  );
}
