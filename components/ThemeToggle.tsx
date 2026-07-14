"use client";

import { Laptop, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "system" | "dark" | "light";

const themes: Theme[] = ["system", "dark", "light"];

function resolveTheme(theme: Theme) {
  if (theme !== "system") return theme;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("system");

  useEffect(() => {
    const saved = (localStorage.getItem("theme") as Theme | null) ?? "system";
    setTheme(saved);
    document.documentElement.dataset.theme = resolveTheme(saved);

    const media = window.matchMedia("(prefers-color-scheme: light)");
    const handleChange = () => {
      if ((localStorage.getItem("theme") ?? "system") === "system") {
        document.documentElement.dataset.theme = resolveTheme("system");
      }
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  function cycleTheme() {
    const next = themes[(themes.indexOf(theme) + 1) % themes.length];
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.dataset.theme = resolveTheme(next);
  }

  const Icon = theme === "dark" ? Moon : theme === "light" ? Sun : Laptop;

  return (
    <button className="theme-toggle" type="button" onClick={cycleTheme} aria-label={`Theme: ${theme}`} title={`Theme: ${theme}`}>
      <Icon size={16} aria-hidden="true" />
      <span>{theme}</span>
    </button>
  );
}
