import Link from "next/link";
import { getProjects } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard";

export const metadata = { title: "My Work" };

export default function Work() {
  const projects = getProjects();
  return (
    <div className="page page-wide">
      <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> \ My Work</nav>
      <h1 className="page-title">My Work</h1>
      <p className="lead">AI products I've taken from idea to launch. Each case study covers the problem, the product decisions behind it and the impact.</p>
      <div className="grid grid-2">
        {projects.map((p) => <ProjectCard key={p.slug} p={p} />)}
      </div>
    </div>
  );
}
