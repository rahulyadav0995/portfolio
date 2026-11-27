"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const icons = {
  home: <path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />,
  work: (<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V4h8v3" /></>),
  approach: (<><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></>),
  certs: (<><circle cx="12" cy="9" r="5" /><path d="m8.5 13.5-1.5 7.5 5-3 5 3-1.5-7.5" /></>),
  contact: <path d="M4 5h16v11H9l-5 4z" />,
};

const items = [
  { key: "home", label: "Home", href: "/" },
  { key: "work", label: "Work", href: "/work" },
  { key: "approach", label: "Approach", href: "/#approach" },
  { key: "certs", label: "Certs", href: "/#certs" },
  { key: "contact", label: "Contact", href: "/#contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const activeKey = pathname.startsWith("/work") ? "work" : "home";
  return (
    <nav className="rail" aria-label="Main">
      {items.map((it) => (
        <Link key={it.key} href={it.href} className={"rail-item" + (it.key === activeKey ? " is-active" : "")}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {icons[it.key]}
          </svg>
          <span>{it.label}</span>
        </Link>
      ))}
    </nav>
  );
}
