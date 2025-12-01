import type { ThemeDefinition } from "./tokens";
export * from "./tokens";

export const toCssVars = (theme: ThemeDefinition) => {
  const vars: Record<string, string> = {};

  Object.entries(theme.colors).forEach(([group, scale]) => {
    Object.entries(scale).forEach(([token, value]) => {
      vars[`--ink-${group}-${token}`] = value;
    });
  });

  Object.entries(theme.typography).forEach(([token, value]) => {
    vars[`--ink-typography-${token}`] = value;
  });

  Object.entries(theme.radii).forEach(([token, value]) => {
    vars[`--ink-radius-${token}`] = value;
  });

  theme.spacingScale.forEach((value, index) => {
    vars[`--ink-space-${index}`] = value;
  });

  return vars;
};
