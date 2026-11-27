import Link from "next/link";
import Nav from "@/components/Nav";
import { site } from "@/lib/content";
import "./globals.css";

export const metadata = {
  title: `${site.name} – ${site.role}`,
  description: site.intro,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <header className="topbar">
          <Link href="/" className="brand"><strong>{site.shortName}</strong> - {site.tagline}</Link>
          <Link href="/#contact" className="btn btn-dark btn-small">Hire me</Link>
        </header>
        <div className="frame">
          <Nav />
          <main className="main">
            <div className="banner">
              {site.banner} <Link href="/#contact">Hiring? Get in touch.</Link>
            </div>
            {children}
            <footer className="footer">
              <span><Link href="/">{site.name}</Link>. Built with Next.js, hosted on Vercel.</span>
              <span className="footer-links">
                <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <Link href="/work">My Work</Link>
              </span>
            </footer>
          </main>
        </div>
      </body>
    </html>
  );
}
