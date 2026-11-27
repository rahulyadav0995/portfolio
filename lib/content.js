import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import siteData from "@/content/site.json";

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

export const site = siteData;

function readProject(file) {
  const slug = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  return { slug, ...data, html: marked.parse(content) };
}

// All published projects, sorted by `order`. Drafts are left out.
export function getProjects() {
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(readProject)
    .filter((p) => !p.draft)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getProject(slug) {
  return getProjects().find((p) => p.slug === slug) || null;
}
