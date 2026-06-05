"use client";

import { useTheme } from "@/context/ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      onTouchEnd={(e) => {
        e.preventDefault();
        toggle();
      }}
      aria-label="Toggle dark mode"
      className="w-10 h-10 flex items-center justify-center rounded-full border border-neutral-100 dark:border-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-500 transition-colors"
    >
      {theme === "light" ? (
        <svg
          className="w-4 h-4 text-neutral-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21.752 15.002A9.718 9.718 0 0112.001 21c-5.385 0-9.75-4.365-9.75-9.75 0-4.128 2.565-7.659 6.189-9.084a.75.75 0 01.964.96 7.5 7.5 0 0010.47 10.47.75.75 0 01.878.406z"
          />
        </svg>
      ) : (
        <svg
          className="w-4 h-4 text-accent-200"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v1.5M12 19.5V21M4.219 4.219l1.061 1.061M17.72 17.72l1.06 1.06M3 12h1.5M19.5 12H21M4.219 19.781l1.061-1.061M17.72 6.28l1.06-1.06"
          />
          <circle cx="12" cy="12" r="4.5" />
        </svg>
      )}
    </button>
  );
}
