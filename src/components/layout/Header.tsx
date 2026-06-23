"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
  { href: "#", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Case Studies" },
  { href: "#team", label: "About" },
  { href: "#launchpad", label: "LaunchPad" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="w-full bg-white dark:bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/logo.png"
            alt="Waglogy"
            width={160}
            height={44}
            className="h-8 md:h-10 w-auto dark:[filter:invert(1)_hue-rotate(180deg)]"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10 text-[15px] font-medium text-neutral-300 dark:text-white/60">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-neutral-600 dark:hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3 shrink-0">
          <ThemeToggle />
          <a
            href="#reach-out"
            className="btn-push hidden md:inline-flex text-[15px] font-bold text-white bg-neutral-600 dark:bg-white dark:text-neutral-600 px-6 py-2.5 rounded-xl [--btn-shadow:#111114] dark:[--btn-shadow:#c2c9cc]"
          >
            Contact
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10"
            aria-label="Toggle menu"
          >
            <span className={`w-5 h-0.5 bg-neutral-600 dark:bg-white transition-all duration-200 ${mobileOpen ? "rotate-45 translate-y-[3px]" : ""}`} />
            <span className={`w-5 h-0.5 bg-neutral-600 dark:bg-white my-[3px] transition-all duration-200 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`w-5 h-0.5 bg-neutral-600 dark:bg-white transition-all duration-200 ${mobileOpen ? "-rotate-45 -translate-y-[3px]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden bg-white dark:bg-[#0a0a0a] overflow-hidden transition-all duration-300 ${mobileOpen ? "max-h-72 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="px-5 py-5 flex flex-col gap-4 border-t border-neutral-100 dark:border-white/5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-base font-medium text-neutral-400 dark:text-white/60 hover:text-neutral-600 dark:hover:text-white transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reach-out"
            onClick={() => setMobileOpen(false)}
            className="btn-push text-[15px] font-bold text-white bg-neutral-600 dark:bg-white dark:text-neutral-600 px-5 py-2.5 rounded-xl text-center mt-2 [--btn-shadow:#111114] dark:[--btn-shadow:#c2c9cc]"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
