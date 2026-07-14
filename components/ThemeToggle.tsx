"use client";

export default function ThemeToggle() {
  return (
    <button
      onClick={() => document.documentElement.classList.toggle("light")}
      aria-label="Toggle theme"
    >
      Theme
    </button>
  );
}
