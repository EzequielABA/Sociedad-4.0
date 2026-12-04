"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

type Theme = "dark" | "light" | "system";
const labels: Record<Theme, string> = { dark: "Oscuro", light: "Claro", system: "Sistema" };
const nextTheme: Record<Theme, Theme> = { dark: "light", light: "system", system: "dark" };

function applyTheme(theme: Theme) {
  const actual = theme === "system" ? (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : theme;
  document.documentElement.dataset.theme = actual;
  document.documentElement.dataset.themeChoice = theme;
  localStorage.setItem("s4-theme", theme);
  window.dispatchEvent(new Event("s4-theme-change"));
}

function subscribe(callback: () => void) {
  window.addEventListener("s4-theme-change", callback);
  return () => window.removeEventListener("s4-theme-change", callback);
}

function getThemeSnapshot(): Theme {
  try {
    const saved = localStorage.getItem("s4-theme") as Theme | null;
    return saved && saved in labels ? saved : "dark";
  } catch { return "dark"; }
}

export function ThemeControl() {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, () => "dark" as Theme);
  useEffect(() => {
    if (theme !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const update = () => { document.documentElement.dataset.theme = media.matches ? "light" : "dark"; };
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [theme]);
  const Icon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;
  return <button className="icon-button theme-control" type="button" onClick={() => applyTheme(nextTheme[theme])} aria-label={`Tema actual: ${labels[theme]}. Cambiar tema`} title={`Tema: ${labels[theme]}`}><Icon size={18} aria-hidden="true" /><span className="theme-control__label">{labels[theme]}</span></button>;
}
