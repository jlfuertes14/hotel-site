"use client";

import { useEffect, useSyncExternalStore } from "react";

type ThemeMode = "day" | "night";
const THEME_KEY = "asteria-theme";
const THEME_EVENT = "asteria-theme-change";

function getThemeSnapshot(): ThemeMode {
  if (typeof window === "undefined") {
    return "day";
  }
  const saved = window.localStorage.getItem(THEME_KEY);
  return saved === "night" ? "night" : "day";
}

function getServerThemeSnapshot(): ThemeMode {
  return "day";
}

function subscribeTheme(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => {};
  }

  window.addEventListener("storage", onStoreChange);
  window.addEventListener(THEME_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(THEME_EVENT, onStoreChange);
  };
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 2.5v2.5" />
        <path d="M12 19v2.5" />
        <path d="M2.5 12H5" />
        <path d="M19 12h2.5" />
        <path d="M5.2 5.2 7 7" />
        <path d="M17 17l1.8 1.8" />
        <path d="M5.2 18.8 7 17" />
        <path d="M17 7l1.8-1.8" />
      </g>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M15.2 2.6a8.9 8.9 0 1 0 6.2 15.1A9.2 9.2 0 0 1 15.2 2.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.classList.toggle("dark", theme === "night");
  }, [theme]);

  function toggleTheme() {
    const next: ThemeMode = theme === "day" ? "night" : "day";
    const root = document.documentElement;
    root.setAttribute("data-theme", next);
    root.classList.toggle("dark", next === "night");
    window.localStorage.setItem(THEME_KEY, next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle border-0 outline-none"
      aria-label="Toggle day and night theme"
      title={theme === "day" ? "Switch to night" : "Switch to day"}
    >
      {theme === "day" ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}
