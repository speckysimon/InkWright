"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  themes,
  type ThemeDefinition,
  type ThemeKey,
  toCssVars,
} from "@inkwright/design-tokens";

type ThemeContextValue = {
  theme: ThemeDefinition;
  key: ThemeKey;
  setTheme: (key: ThemeKey) => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const DEFAULT_THEME: ThemeKey = "dark";

export const InkThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeKey, setThemeKey] = useState<ThemeKey>(DEFAULT_THEME);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("ink-theme");
    if (stored && themes[stored as ThemeKey]) {
      setThemeKey(stored as ThemeKey);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("ink-theme", themeKey);
  }, [themeKey]);

  const value = useMemo<ThemeContextValue>(() => {
    return {
      theme: themes[themeKey],
      key: themeKey,
      setTheme: setThemeKey,
    };
  }, [themeKey]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    const vars = toCssVars(themes[themeKey]);
    Object.entries(vars).forEach(([token, value]) => {
      root.style.setProperty(token, value);
    });
  }, [themeKey]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useInkTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useInkTheme must be used within InkThemeProvider");
  }
  return ctx;
};
