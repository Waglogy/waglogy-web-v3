"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const ROWS = [
  [
    { l: "esc", w: 1, key: "Escape" }, { l: "F1", w: 1 }, { l: "F2", w: 1 }, { l: "F3", w: 1 },
    { l: "F4", w: 1 }, { l: "F5", w: 1 }, { l: "F6", w: 1 }, { l: "F7", w: 1 },
    { l: "F8", w: 1 }, { l: "F9", w: 1 }, { l: "F10", w: 1 }, { l: "F11", w: 1 },
    { l: "F12", w: 1 }, { l: "⌫", w: 1, key: "Backspace" },
  ],
  [
    { l: "`", w: 1, key: "`" }, { l: "1", w: 1, key: "1" }, { l: "2", w: 1, key: "2" }, { l: "3", w: 1, key: "3" },
    { l: "4", w: 1, key: "4" }, { l: "5", w: 1, key: "5" }, { l: "6", w: 1, key: "6" }, { l: "7", w: 1, key: "7" },
    { l: "8", w: 1, key: "8" }, { l: "9", w: 1, key: "9" }, { l: "0", w: 1, key: "0" }, { l: "-", w: 1, key: "-" },
    { l: "=", w: 1, key: "=" }, { l: "delete", w: 1.5, key: "Backspace" },
  ],
  [
    { l: "tab", w: 1.5 }, { l: "Q", w: 1, key: "q" }, { l: "W", w: 1, key: "w" }, { l: "E", w: 1, key: "e" },
    { l: "R", w: 1, key: "r" }, { l: "T", w: 1, key: "t" }, { l: "Y", w: 1, key: "y" }, { l: "U", w: 1, key: "u" },
    { l: "I", w: 1, key: "i" }, { l: "O", w: 1, key: "o" }, { l: "P", w: 1, key: "p" }, { l: "[", w: 1, key: "[" },
    { l: "]", w: 1, key: "]" }, { l: "\\", w: 1, key: "\\" },
  ],
  [
    { l: "caps", w: 1.8 }, { l: "A", w: 1, key: "a" }, { l: "S", w: 1, key: "s" }, { l: "D", w: 1, key: "d" },
    { l: "F", w: 1, key: "f" }, { l: "G", w: 1, key: "g" }, { l: "H", w: 1, key: "h" }, { l: "J", w: 1, key: "j" },
    { l: "K", w: 1, key: "k" }, { l: "L", w: 1, key: "l" }, { l: ";", w: 1, key: ";" }, { l: "'", w: 1, key: "'" },
    { l: "return", w: 1.7, key: "Enter" },
  ],
  [
    { l: "shift", w: 2.3 }, { l: "Z", w: 1, key: "z" }, { l: "X", w: 1, key: "x" }, { l: "C", w: 1, key: "c" },
    { l: "V", w: 1, key: "v" }, { l: "B", w: 1, key: "b" }, { l: "N", w: 1, key: "n" }, { l: "M", w: 1, key: "m" },
    { l: ",", w: 1, key: "," }, { l: ".", w: 1, key: "." }, { l: "/", w: 1, key: "/" }, { l: "shift", w: 2.2 },
  ],
  [
    { l: "fn", w: 1 }, { l: "ctrl", w: 1 }, { l: "⌥", w: 1.2 }, { l: "⌘", w: 1.4 },
    { l: "", w: 5.4, key: " " },
    { l: "⌘", w: 1.4 }, { l: "⌥", w: 1.2 }, { l: "◀", w: 1 }, { l: "▶", w: 1 },
  ],
];

const HIGHLIGHT = new Set(["W", "A", "G", "L", "O", "Y"]);

const SEARCH_ITEMS = [
  { title: "Web Development", desc: "High-performance, scalable web platforms", href: "/services/web-development" },
  { title: "Application Development", desc: "Native and cross-platform mobile solutions", href: "/services/application-development" },
  { title: "AI & Automation", desc: "Intelligent systems that streamline operations", href: "/services/ai-automation" },
  { title: "UI / UX Design", desc: "Interfaces designed around human behavior", href: "/services/ui-ux" },
  { title: "Cloud Hosting", desc: "Secure, zero-downtime infrastructure", href: "/services/hosting" },
  { title: "Tech Consultancy", desc: "Strategic technical direction and audits", href: "/services/consultancy" },
  { title: "Desktop Applications", desc: "Custom desktop software for complex workflows", href: "/services/desktop-applications" },
  { title: "Business Email", desc: "Enterprise-grade custom email solutions", href: "/services/personalized-mail-address" },
  { title: "Case Studies", desc: "See our recent work and results", href: "#projects" },
  { title: "Our Team", desc: "The people behind Waglogy", href: "#team" },
  { title: "Contact Us", desc: "Get in touch with our team", href: "#reach-out" },
];

export default function Keyboard3D() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [scale, setScale] = useState(1);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  // Scroll scale
  useEffect(() => {
    const onScroll = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const viewH = window.innerHeight;
      const progress = Math.max(0, Math.min(1, 1 - rect.top / viewH));
      setScale(1 + progress * 0.35);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Focus input when search opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  // Listen for real keyboard input to open search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setQuery("");
        return;
      }
      // Don't capture if already focused on the search input or any other form field
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "Backspace") {
        e.preventDefault();
        setSearchOpen(true);
        setQuery((q) => q.slice(0, -1));
        return;
      }

      if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setSearchOpen(true);
        setQuery((q) => q + e.key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleKeyClick = useCallback((key?: string) => {
    if (!key) return;

    // Visual press
    setPressedKey(key);
    setTimeout(() => setPressedKey(null), 150);

    if (key === "Escape") {
      setSearchOpen(false);
      setQuery("");
      return;
    }
    if (key === "Backspace") {
      setQuery((q) => q.slice(0, -1));
      if (!searchOpen) setSearchOpen(true);
      return;
    }
    if (key === "Enter") {
      // Navigate to first result
      const results = SEARCH_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.desc.toLowerCase().includes(query.toLowerCase())
      );
      if (results.length > 0) {
        window.location.href = results[0].href;
      }
      return;
    }

    if (!searchOpen) setSearchOpen(true);
    setQuery((q) => q + (key === " " ? " " : key));
  }, [searchOpen, query]);

  const filteredItems = query.trim()
    ? SEARCH_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.desc.toLowerCase().includes(query.toLowerCase())
      )
    : SEARCH_ITEMS;

  return (
    <>
      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => { setSearchOpen(false); setQuery(""); }}
          />

          {/* Search box */}
          <div className="relative z-10 w-full max-w-xl mx-4 bg-white dark:bg-[#18181b] rounded-2xl shadow-2xl shadow-black/20 border border-neutral-100 dark:border-white/10 overflow-hidden animate-[fadeInScale_0.2s_ease-out]">
            {/* Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-neutral-100 dark:border-white/5">
              <svg className="w-5 h-5 text-neutral-300 dark:text-white/30 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") { setSearchOpen(false); setQuery(""); }
                }}
                placeholder="Search services, pages..."
                className="flex-1 bg-transparent text-neutral-600 dark:text-white text-base font-medium placeholder-neutral-200 dark:placeholder-white/20 focus:outline-none"
              />
              <kbd className="hidden md:flex items-center px-2 py-0.5 text-[10px] font-semibold text-neutral-300 dark:text-white/20 bg-neutral-50 dark:bg-white/5 rounded border border-neutral-100 dark:border-white/10">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[320px] overflow-y-auto py-2">
              {filteredItems.length === 0 ? (
                <div className="px-5 py-8 text-center">
                  <p className="text-sm text-neutral-300 dark:text-white/30">No results for &ldquo;{query}&rdquo;</p>
                </div>
              ) : (
                filteredItems.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    onClick={() => { setSearchOpen(false); setQuery(""); }}
                    className="flex items-center gap-4 px-5 py-3 hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-200/10 flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4 text-primary-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-neutral-600 dark:text-white">{item.title}</p>
                      <p className="text-xs text-neutral-300 dark:text-white/30">{item.desc}</p>
                    </div>
                  </a>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Keyboard — stays above the backdrop */}
      <div ref={wrapperRef} className="w-full relative z-[110]" style={{ perspective: "1200px" }}>
        <div
          className="mx-auto max-w-[900px] bg-[#0e0e11] rounded-2xl p-3 md:p-4 shadow-[0_40px_100px_-10px_rgba(0,0,0,0.5),0_15px_40px_-5px_rgba(0,0,0,0.3),0_0_0_1px_rgba(255,255,255,0.03)]"
          style={{
            transform: `rotateX(28deg) scale(${scale})`,
            transformOrigin: "center bottom",
            transition: "transform 0.1s linear",
            willChange: "transform",
          }}
        >
          {ROWS.map((row, ri) => (
            <div key={ri} className="flex gap-[3px] md:gap-1 mb-[3px] md:mb-1">
              {row.map((keyData, ki) => {
                const isHi = HIGHLIGHT.has(keyData.l);
                const isPressed = pressedKey === keyData.key;
                const isClickable = !!keyData.key;
                return (
                  <button
                    key={`${ri}-${ki}`}
                    type="button"
                    onClick={() => handleKeyClick(keyData.key)}
                    className={`
                      flex items-center justify-center rounded-[4px] md:rounded-md
                      text-[6px] md:text-[9px] font-semibold select-none
                      transition-all duration-150
                      ${isHi
                        ? "bg-primary-200 text-white shadow-[0_0_12px_rgba(56,182,253,0.4)]"
                        : "bg-[#1e1e24] text-white/30 shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
                      }
                      ${isPressed ? "!bg-primary-200 !text-white scale-90" : ""}
                      ${isClickable ? "cursor-pointer hover:brightness-125 active:scale-90" : "cursor-default"}
                    `}
                    style={{ flex: `${keyData.w} 0 0%`, height: "28px" }}
                  >
                    {keyData.l}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
