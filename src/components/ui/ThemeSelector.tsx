"use client";

import { useEffect, useId, useRef } from "react";

export function ThemeSelector() {
  const id = useId();

  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("nexa-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.dataset.theme = savedTheme;

      if (selectRef.current) {
        selectRef.current.value = savedTheme;
      }
    }
  }, []);

  return (
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="font-medium">
        Theme
      </label>
      <select
        id={id}
        ref={selectRef}
        defaultValue="system"
        className="rounded-lg border border-border bg-surface px-3 py-2 text-foreground focus-visible:outline-2 focus-visible:outline-primary"
        onChange={(event) => {
          const theme = event.currentTarget.value;
          if (theme === "system") {
            delete document.documentElement.dataset.theme;
            window.localStorage.removeItem("nexa-theme");
          } else {
            document.documentElement.dataset.theme = theme;
            window.localStorage.setItem("nexa-theme", theme);
          }
        }}>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </div>
  );
}
