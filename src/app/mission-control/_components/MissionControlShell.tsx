"use client";

import { useEffect, useRef, useState } from "react";
import { ControlIcon } from "./ControlUI";
import Link from "next/link";
import { useAuth } from "@/context/AuthProvider";
import { usePathname, useRouter } from "next/navigation";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Missions",
    href: "/mission-control/missions",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    label: "Projects",
    href: "/mission-control/projects",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h4v6H4V6zM14 4h4a2 2 0 012 2v2h-6V4zM14 12h6v6a2 2 0 01-2 2h-4v-8zM4 14h6v6H6a2 2 0 01-2-2v-4z" />
      </svg>
    ),
  },
  {

    label: "Insights",
    href: "/mission-control/insights",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    label: "Contacts",
    href: "/mission-control/contacts",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Subscribers",
    href: "/mission-control/subscribers",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 100-8 4 4 0 000 8zm6-4a3 3 0 10-2-5.24M5 11a3 3 0 002-5.24" />
      </svg>
    ),
  },
  {
    label: "Leads",
    href: "/mission-control/leads",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    label: "Clients",
    href: "/mission-control/clients",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    label: "Finance",
    href: "/mission-control/finance",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    label: "ID Cards",
    href: "/mission-control/id-cards",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
      </svg>
    ),
  },
  {
    label: "Search Console",
    href: "/mission-control/search-console",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
];

const NAV_GROUPS = [
  { label: "Workspace", items: ["Missions", "Clients", "Leads", "Finance", "ID Cards"] },
  { label: "Website", items: ["Projects", "Insights"] },
  { label: "Audience", items: ["Contacts", "Subscribers"] },
];

export default function MissionControlShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const current = NAV_ITEMS.find(item => pathname === item.href || pathname.startsWith(`${item.href}/`));

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    const menuButton = menuRef.current;
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
      if (event.key !== "Tab") return;
      const controls = drawerRef.current?.querySelectorAll<HTMLElement>('a[href], button');
      if (!controls?.length) return;
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      menuButton?.focus();
    };
  }, [mobileOpen]);

  const navContent = <>
    <Link href="/mission-control/missions" className="mc-brand" onClick={() => setMobileOpen(false)}>
      <span className="mc-mark">w</span>
      <span><strong>Waglogy</strong><small>Mission Control</small></span>
    </Link>
    <nav className="mc-nav" aria-label="Mission Control">
      {NAV_GROUPS.map(group => <div className="mc-nav-group" key={group.label}>
        <p className="mc-eyebrow">{group.label}</p>
        {group.items.map(label => {
          const item = NAV_ITEMS.find(item => item.label === label)!;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} aria-current={active ? "page" : undefined} className={`mc-nav-link ${active ? "is-active" : ""}`}>
            {item.icon}<span>{item.label}</span>{active && <span className="mc-active-dot" />}
          </Link>;
        })}
      </div>)}
    </nav>
    <div className="mc-sidebar-bottom">
      <Link href="/" className="mc-website-link">Visit website <ControlIcon name="external" /></Link>
      <div className="mc-profile"><span className="mc-avatar">{user?.name?.charAt(0).toUpperCase() ?? "W"}</span><div><strong>{user?.name || "Your workspace"}</strong><small>Administrator</small></div>
        <button onClick={() => { logout(); router.replace("/mission-control"); }} title="Sign out" aria-label="Sign out" className="mc-signout"><ControlIcon name="logout" /></button>
      </div>
    </div>
  </>;

  return <div className="mc-app">
    <aside className="mc-sidebar hidden lg:flex">{navContent}</aside>
    <div className="lg:pl-64">
      <header className="mc-topbar">
        <div className="flex items-center gap-3">
          <button ref={menuRef} className="mc-menu lg:hidden" aria-label="Open navigation" aria-expanded={mobileOpen} aria-controls="mc-drawer" onClick={() => setMobileOpen(true)}><ControlIcon name="menu" /></button>
          <span className="mc-breadcrumb">Workspace <span>/</span> <strong>{current?.label ?? "Mission Control"}</strong></span>
        </div>
        <span className="mc-topbar-note"><span /> A little clarity. A lot of possibility.</span>
      </header>
      <main className="mc-content">{children}</main>
      <footer className="mc-footer">Made for a more focused day.<span>Waglogy · Mission Control</span></footer>
    </div>
    {mobileOpen && <div className="mc-drawer-overlay lg:hidden">
      <div className="mc-backdrop" onClick={() => setMobileOpen(false)} />
      <aside ref={drawerRef} id="mc-drawer" className="mc-sidebar mc-mobile-sidebar" role="dialog" aria-modal="true" aria-label="Navigation">
        <button onClick={() => setMobileOpen(false)} className="mc-close" aria-label="Close navigation"><ControlIcon name="close" /></button>
        {navContent}
      </aside>
    </div>}
  </div>;
}
