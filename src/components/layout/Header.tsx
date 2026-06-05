"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#vision", label: "Vision" },
  // { href: "/insights", label: "Insights" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 z-50 bg-white/95 dark:bg-neutral-600/95 backdrop-blur-md border-b border-neutral-50/50 dark:border-neutral-500/50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-5 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0 max-w-[140px] md:max-w-none">
          <Image
            src="/images/logo.png"
            alt="Waglogy"
            width={180}
            height={50}
            className="h-8 md:h-12 w-auto dark:[filter:invert(1)_hue-rotate(180deg)]"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex gap-8 text-sm font-bold text-neutral-200 dark:text-neutral-100">
          {navLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-neutral-600 dark:hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-neutral-600 dark:hover:text-white transition-colors"
              >
                {link.label}
              </a>
            )
          )}
        </div>

        {/* Right side — toggle + CTA + hamburger */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <ThemeToggle />
          <a
            href="#reach-out"
            className="hidden md:inline-flex text-sm font-bold uppercase tracking-widest text-white bg-neutral-600 dark:bg-white dark:text-neutral-600 px-5 py-2.5 rounded-full hover:bg-primary-200 dark:hover:bg-primary-200 dark:hover:text-white transition-colors"
          >
            Reach Out
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            onTouchEnd={(e) => {
              e.preventDefault();
              setMobileOpen(!mobileOpen);
            }}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg"
            aria-label="Toggle menu"
          >
            <span
              className={`w-5 h-0.5 bg-neutral-600 dark:bg-white transition-transform duration-200 ${mobileOpen ? "rotate-45 translate-y-[3px]" : ""}`}
            />
            <span
              className={`w-5 h-0.5 bg-neutral-600 dark:bg-white my-[3px] transition-opacity duration-200 ${mobileOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`w-5 h-0.5 bg-neutral-600 dark:bg-white transition-transform duration-200 ${mobileOpen ? "-rotate-45 -translate-y-[3px]" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-neutral-600 border-t border-neutral-50 dark:border-neutral-500 px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-bold text-neutral-400 dark:text-neutral-100 hover:text-neutral-600 dark:hover:text-white transition-colors py-1"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-bold text-neutral-400 dark:text-neutral-100 hover:text-neutral-600 dark:hover:text-white transition-colors py-1"
              >
                {link.label}
              </a>
            )
          )}
          <a
            href="#reach-out"
            onClick={() => setMobileOpen(false)}
            className="text-sm font-bold uppercase tracking-widest text-white bg-neutral-600 dark:bg-white dark:text-neutral-600 px-5 py-2.5 rounded-full hover:bg-primary-200 transition-colors text-center mt-2"
          >
            Reach Out
          </a>
        </div>
      )}
    </nav>
  );
}
