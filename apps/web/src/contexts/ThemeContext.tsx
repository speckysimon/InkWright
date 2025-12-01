'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface ThemeColors {
  background: string;
  cardBackground: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentHover: string;
  accentActive: string;
}

export interface Theme {
  name: string;
  colors: ThemeColors;
}

// Predefined themes
export const themes: Record<string, Theme> = {
  dark: {
    name: 'Dark',
    colors: {
      background: '#090b10',
      cardBackground: '#121623',
      border: '#232a40',
      textPrimary: '#f4f6fb',
      textSecondary: '#c1c6d4',
      textMuted: '#959bb0',
      accent: '#10b981', // emerald-500
      accentHover: '#059669', // emerald-600
      accentActive: '#047857', // emerald-700
    },
  },
  light: {
    name: 'Light',
    colors: {
      background: '#ffffff',
      cardBackground: '#f9fafb',
      border: '#e5e7eb',
      textPrimary: '#111827',
      textSecondary: '#374151',
      textMuted: '#6b7280',
      accent: '#10b981',
      accentHover: '#059669',
      accentActive: '#047857',
    },
  },
  sepia: {
    name: 'Sepia',
    colors: {
      background: '#f4ecd8',
      cardBackground: '#ede1c9',
      border: '#d4c5a9',
      textPrimary: '#3d2f1f',
      textSecondary: '#5b4636',
      textMuted: '#8b7355',
      accent: '#d97706', // amber-600
      accentHover: '#b45309', // amber-700
      accentActive: '#92400e', // amber-800
    },
  },
  midnight: {
    name: 'Midnight',
    colors: {
      background: '#0f172a',
      cardBackground: '#1e293b',
      border: '#334155',
      textPrimary: '#f1f5f9',
      textSecondary: '#cbd5e1',
      textMuted: '#94a3b8',
      accent: '#3b82f6', // blue-500
      accentHover: '#2563eb', // blue-600
      accentActive: '#1d4ed8', // blue-700
    },
  },
  forest: {
    name: 'Forest',
    colors: {
      background: '#14120e',
      cardBackground: '#1f2419',
      border: '#2d3426',
      textPrimary: '#f0f4e8',
      textSecondary: '#d4dcc8',
      textMuted: '#a8b399',
      accent: '#22c55e', // green-500
      accentHover: '#16a34a', // green-600
      accentActive: '#15803d', // green-700
    },
  },
  custom: {
    name: 'Custom',
    colors: {
      background: '#090b10',
      cardBackground: '#121623',
      border: '#232a40',
      textPrimary: '#f4f6fb',
      textSecondary: '#c1c6d4',
      textMuted: '#959bb0',
      accent: '#10b981',
      accentHover: '#059669',
      accentActive: '#047857',
    },
  },
};

interface ThemeContextType {
  currentTheme: string;
  theme: Theme;
  setTheme: (themeName: string) => void;
  updateCustomTheme: (colors: Partial<ThemeColors>) => void;
  availableThemes: string[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<string>('dark');
  const [customColors, setCustomColors] = useState<ThemeColors>(themes.dark.colors);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load theme from API or localStorage on mount
  useEffect(() => {
    const loadTheme = async () => {
      // First try localStorage for immediate load
      const savedTheme = localStorage.getItem('inkwright-theme');
      const savedCustomColors = localStorage.getItem('inkwright-custom-colors');
      
      if (savedTheme) {
        setCurrentTheme(savedTheme);
      }
      
      if (savedCustomColors) {
        try {
          setCustomColors(JSON.parse(savedCustomColors));
        } catch (e) {
          console.error('Failed to parse custom colors', e);
        }
      }

      // Then try to load from API if user is logged in
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await fetch('http://localhost:4000/settings', {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          });
          
          if (response.ok) {
            const settings = await response.json();
            if (settings.currentTheme) {
              setCurrentTheme(settings.currentTheme);
              localStorage.setItem('inkwright-theme', settings.currentTheme);
            }
            if (settings.customThemeColors) {
              const colors = JSON.parse(settings.customThemeColors);
              setCustomColors(colors);
              localStorage.setItem('inkwright-custom-colors', settings.customThemeColors);
            }
          }
        } catch (e) {
          console.error('Failed to load theme from API', e);
        }
      }
      
      setIsLoaded(true);
    };

    loadTheme();
  }, []);

  // Apply theme to CSS variables
  useEffect(() => {
    const colors = currentTheme === 'custom' ? customColors : themes[currentTheme].colors;
    
    const root = document.documentElement;
    root.style.setProperty('--color-background', colors.background);
    root.style.setProperty('--color-card-background', colors.cardBackground);
    root.style.setProperty('--color-border', colors.border);
    root.style.setProperty('--color-text-primary', colors.textPrimary);
    root.style.setProperty('--color-text-secondary', colors.textSecondary);
    root.style.setProperty('--color-text-muted', colors.textMuted);
    root.style.setProperty('--color-accent', colors.accent);
    root.style.setProperty('--color-accent-hover', colors.accentHover);
    root.style.setProperty('--color-accent-active', colors.accentActive);
  }, [currentTheme, customColors]);

  const setTheme = async (themeName: string) => {
    setCurrentTheme(themeName);
    localStorage.setItem('inkwright-theme', themeName);
    
    // Save to API if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      try {
        await fetch('http://localhost:4000/settings/theme', {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ currentTheme: themeName }),
        });
      } catch (e) {
        console.error('Failed to save theme to API', e);
      }
    }
  };

  const updateCustomTheme = async (colors: Partial<ThemeColors>) => {
    const newColors = { ...customColors, ...colors };
    setCustomColors(newColors);
    const colorsJson = JSON.stringify(newColors);
    localStorage.setItem('inkwright-custom-colors', colorsJson);
    setCurrentTheme('custom');
    localStorage.setItem('inkwright-theme', 'custom');
    
    // Save to API if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      try {
        await fetch('http://localhost:4000/settings/theme', {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            currentTheme: 'custom',
            customThemeColors: colorsJson,
          }),
        });
      } catch (e) {
        console.error('Failed to save custom theme to API', e);
      }
    }
  };

  const theme: Theme = currentTheme === 'custom' 
    ? { name: 'Custom', colors: customColors }
    : themes[currentTheme];

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        theme,
        setTheme,
        updateCustomTheme,
        availableThemes: Object.keys(themes).filter(t => t !== 'custom'),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
