export type ColorScale = {
  [token: string]: string;
};

export type ThemeDefinition = {
  name: string;
  description: string;
  colors: {
    surface: ColorScale;
    text: ColorScale;
    accent: ColorScale;
    status: ColorScale;
  };
  typography: {
    fontFamily: string;
    codeFontFamily: string;
  };
  radii: {
    sm: string;
    md: string;
    lg: string;
    full: string;
  };
  spacingScale: string[];
};

const neutralSurface: ColorScale = {
  background: "#090b10",
  elevated: "#121623",
  overlay: "#1b2134",
  highlight: "#232a40",
};

const neutralText: ColorScale = {
  primary: "#f4f6fb",
  secondary: "#c1c6d4",
  muted: "#959bb0",
  disabled: "#5a6073",
};

const accent: ColorScale = {
  gold: "#f2c94c",
  ember: "#f2994a",
  azure: "#56ccf2",
  lilac: "#bb6bd9",
};

const status: ColorScale = {
  success: "#6fcf97",
  warning: "#f2c94c",
  danger: "#eb5757",
  info: "#2f80ed",
};

export const darkTheme: ThemeDefinition = {
  name: "InkWright Dark",
  description: "Cinematic midnight palette with warm gold accents.",
  colors: {
    surface: neutralSurface,
    text: neutralText,
    accent,
    status,
  },
  typography: {
    fontFamily: '"Inter", "Geist", system-ui, -apple-system, sans-serif',
    codeFontFamily: '"Geist Mono", "SFMono-Regular", Menlo, monospace',
  },
  radii: {
    sm: "6px",
    md: "12px",
    lg: "18px",
    full: "999px",
  },
  spacingScale: ["0", "4px", "8px", "12px", "16px", "20px", "24px", "32px", "40px"],
};

export const lightTheme: ThemeDefinition = {
  ...darkTheme,
  name: "InkWright Light",
  description: "Soft parchment-inspired palette for bright environments.",
  colors: {
    surface: {
      background: "#f9f7f3",
      elevated: "#fffdf8",
      overlay: "#f2ede4",
      highlight: "#e6dfd2",
    },
    text: {
      primary: "#1b1d24",
      secondary: "#464a5c",
      muted: "#6b7085",
      disabled: "#9ca1b6",
    },
    accent: {
      ...accent,
      gold: "#d6a832",
    },
    status,
  },
};

export const themes = {
  dark: darkTheme,
  light: lightTheme,
};

export type ThemeKey = keyof typeof themes;
