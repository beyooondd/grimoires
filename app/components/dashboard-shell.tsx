"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navItems = [
  { label: "Home", icon: "sun", href: "/" },
  { label: "Inbox", icon: "letter", href: "/inbox" },
  { label: "Profile", icon: "mirror", href: "/profile" },
  { label: "Stats", icon: "chart", href: "/stats" },
  { label: "Calendar", icon: "moon", href: "/calendar" },
  { label: "Clients", icon: "figures", href: "/clients" },
  { label: "Referrals", icon: "orbit", href: "/referrals" },
  { label: "Payouts", icon: "chest", href: "/payouts" }
];

function MysticIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="mystic-icon">
      <circle cx="16" cy="16" r="11" />
      {name === "sun" && (
        <>
          <circle cx="16" cy="16" r="4" />
          <path d="M16 2v5M16 25v5M2 16h5M25 16h5M6.1 6.1l3.6 3.6M22.3 22.3l3.6 3.6M25.9 6.1l-3.6 3.6M9.7 22.3l-3.6 3.6" />
        </>
      )}
      {name === "letter" && <path d="M8 11h16v11H8zM8 11l8 7 8-7" />}
      {name === "mirror" && <path d="M16 7c4 0 7 3 7 7s-3 7-7 7-7-3-7-7 3-7 7-7ZM13 24h6M16 21v6" />}
      {name === "chart" && <path d="M9 22V12M16 22V8M23 22v-6M7 23h18" />}
      {name === "moon" && <path d="M20 8c-5 1-8 5-7 10 1 4 5 6 9 4-2 3-7 4-11 1-5-4-4-12 2-15 3-1 5-1 7 0Z" />}
      {name === "figures" && <path d="M11 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM21 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 24c1-4 3-6 5-6s4 2 5 6M16 24c1-4 3-6 5-6s4 2 5 6" />}
      {name === "orbit" && <path d="M7 18c4 7 14 7 18 0M7 14c4-7 14-7 18 0M16 7v18M10 10l12 12M22 10 10 22" />}
      {name === "chest" && <path d="M8 14h16v10H8zM11 14v-3c0-2 2-4 5-4s5 2 5 4v3M8 18h16M16 17v4" />}
    </svg>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">G</div>
          <div>
            <p>Grimoires</p>
            <span>Artist Ledger</span>
          </div>
        </div>
        <div className="ornament" />
        <nav>
          <p className="nav-kicker">Study</p>
          {navItems.slice(0, 4).map((item) => (
            <Link className={pathname === item.href ? "active" : ""} href={item.href} key={item.label}>
              <MysticIcon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          ))}
          <p className="nav-kicker">Enchantments</p>
          {navItems.slice(4).map((item, index) => (
            <Link className={pathname === item.href ? "active" : ""} href={item.href} key={item.label}>
              <MysticIcon name={item.icon} />
              <span>{item.label}</span>
              {index < 3 && <b>New</b>}
            </Link>
          ))}
        </nav>
        <div className="sidebar-card">
          <span>Wax seal</span>
          <strong>87%</strong>
          <p>Calendar availability for May rituals and private appointments.</p>
        </div>
      </aside>
      <section className="workspace">{children}</section>
    </main>
  );
}

export function PageHeader({
  section,
  title,
  action = "New Booking"
}: {
  section: string;
  title: string;
  action?: string;
}) {
  return (
    <header className="topbar">
      <div>
        <p className="breadcrumb">Celestial CRM / {section}</p>
        <h1>{title}</h1>
      </div>
      <button>{action}</button>
    </header>
  );
}

export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-title">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  );
}

export function ZodiacRing() {
  return (
    <div className="zodiac-ring" aria-hidden="true">
      <span>AR</span>
      <span>TA</span>
      <span>GE</span>
      <span>CN</span>
      <span>LE</span>
      <span>VI</span>
    </div>
  );
}
