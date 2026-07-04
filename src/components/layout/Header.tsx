"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active hash section via IntersectionObserver
  useEffect(() => {
    const sections = navLinks
      .filter((l) => l.href.startsWith("#"))
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  const isActive = useCallback(
    (href: string) => {
      if (href === "/") return pathname === "/" && !activeHash;
      if (href.startsWith("#")) return activeHash === href;
      return pathname === href;
    },
    [pathname, activeHash]
  );

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const NavLink = ({ href, label }: { href: string; label: string }) => {
    const active = isActive(href);
    const cls = `relative py-1 text-[14px] font-[600] transition-all duration-[250ms] ease-in-out ${
      active
        ? "text-[#2563EB]"
        : "text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white"
    }`;

    const underline = (
      <span
        className={`absolute -bottom-0.5 left-0 h-[2px] bg-primary rounded-full transition-all duration-[250ms] ease-in-out ${
          active ? "w-full" : "w-0"
        }`}
      />
    );

    return href.startsWith("/") ? (
      <Link href={href} className={cls}>
        {label}
        {underline}
      </Link>
    ) : (
      <a href={href} className={cls}>
        {label}
        {underline}
      </a>
    );
  };

  return (
    <>
      <nav
        className={`w-full fixed top-0 z-50 border-b transition-all duration-[250ms] ease-in-out ${
          scrolled
            ? "bg-white/75 dark:bg-[#0F172A]/75 backdrop-blur-[16px] border-border dark:border-[#334155]"
            : "bg-white dark:bg-navy border-transparent"
        }`}
      >
        <div
          className={`max-w-[1280px] mx-auto px-5 md:pl-12 md:pr-8 h-[72px] flex items-center transition-all duration-[250ms] ease-in-out ${
            scrolled ? "h-[64px]" : ""
          }`}
        >
          {/* Logo — icon mark + wordmark (Inter) */}
          <Link href="/" className="group flex items-center gap-2.5 shrink-0" aria-label="Waglogy — Home">
            <span className="flex items-center justify-center rounded-full transition-all duration-[250ms] ease-in-out dark:bg-white dark:ring-1 dark:ring-white/80 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1)]">
              <Image
                src="/images/icon.png"
                alt=""
                width={44}
                height={44}
                priority
                className={`w-auto transition-all duration-[250ms] ease-in-out group-hover:scale-105 ${
                  scrolled ? "h-7 md:h-8" : "h-8 md:h-9"
                }`}
              />
            </span>
            <span
              className={`font-extrabold tracking-[-0.02em] leading-none transition-all duration-[250ms] ease-in-out ${
                scrolled ? "text-[19px] md:text-[21px]" : "text-[21px] md:text-[23px]"
              }`}
            >
              <span className="text-navy dark:text-white">Wag</span>
              <span className="text-primary">logy</span>
            </span>

          </Link>
          {/* Spacer between logo and nav */}
          <div className="hidden md:block w-[44px] shrink-0" />

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </div>

          {/* Push right side to the end */}
          <div className="flex-1" />

          {/* Right side — toggle + CTA + hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggle />
            <Link
              href="/start-project"
              className="hidden md:inline-flex items-center justify-center text-[13px] font-semibold text-white bg-primary hover:bg-primary-dark h-[48px] px-6 rounded-[9999px] shadow-[0_8px_24px_rgba(37,99,235,0.18)] hover:shadow-[0_8px_24px_rgba(37,99,235,0.28)] transition-all duration-[250ms] ease-in-out"
            >
              Start Your Project
            </Link>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg transition-all duration-[250ms] ease-in-out"
              aria-label="Toggle menu"
            >
              <span
                className={`w-5 h-[1.5px] bg-navy dark:bg-white rounded-full transition-all duration-[250ms] ease-in-out ${
                  mobileOpen ? "rotate-45 translate-y-[5px]" : ""
                }`}
              />
              <span
                className={`w-5 h-[1.5px] bg-navy dark:bg-white rounded-full my-[3.5px] transition-all duration-[250ms] ease-in-out ${
                  mobileOpen ? "opacity-0 scale-x-0" : ""
                }`}
              />
              <span
                className={`w-5 h-[1.5px] bg-navy dark:bg-white rounded-full transition-all duration-[250ms] ease-in-out ${
                  mobileOpen ? "-rotate-45 -translate-y-[5px]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden transition-opacity duration-[250ms] ease-in-out ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile slide-in menu */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-[280px] bg-white dark:bg-navy shadow-[-8px_0_30px_rgba(0,0,0,0.08)] md:hidden transition-transform duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close button */}
        <div className="flex justify-end px-5 pt-5">
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-muted dark:text-[#94A3B8] hover:text-navy dark:hover:text-white transition-all duration-[250ms] ease-in-out"
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="4" y1="4" x2="16" y2="16" />
              <line x1="16" y1="4" x2="4" y2="16" />
            </svg>
          </button>
        </div>

        {/* Mobile nav links */}
        <div className="flex flex-col gap-1 px-5 pt-4">
          {navLinks.map((link, i) => {
            const active = isActive(link.href);
            const cls = `text-[15px] font-medium px-3 py-2.5 rounded-lg transition-all duration-[250ms] ease-in-out ${
              active
                ? "text-primary bg-primary/5"
                : "text-body dark:text-[#94A3B8] hover:text-navy dark:hover:text-white hover:bg-bg-secondary dark:hover:bg-[#1E293B]"
            }`;

            return link.href.startsWith("/") ? (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cls}
                style={{ transitionDelay: mobileOpen ? `${i * 30}ms` : "0ms" }}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cls}
                style={{ transitionDelay: mobileOpen ? `${i * 30}ms` : "0ms" }}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Mobile CTA */}
        <div className="px-5 pt-6">
          <Link
            href="/start-project"
            onClick={() => setMobileOpen(false)}
            className="block text-center text-[14px] font-semibold text-white bg-primary hover:bg-primary-dark px-5 py-3 rounded-full shadow-[0_8px_24px_rgba(37,99,235,0.18)] transition-all duration-[250ms] ease-in-out"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </>
  );
}
