'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme, themes } from '@/contexts/ThemeContext';

export default function SettingsPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { currentTheme, theme, setTheme, updateCustomTheme, availableThemes } = useTheme();
  
  const [customColors, setCustomColors] = useState(theme.colors);
  const [activeTab, setActiveTab] = useState<'general' | 'theme' | 'reader'>('theme');

  if (!user) {
    router.push('/login');
    return null;
  }

  const handleColorChange = (key: keyof typeof customColors, value: string) => {
    const newColors = { ...customColors, [key]: value };
    setCustomColors(newColors);
  };

  const applyCustomTheme = () => {
    updateCustomTheme(customColors);
  };

  const resetToDefault = () => {
    const defaultColors = themes.dark.colors;
    setCustomColors(defaultColors);
    updateCustomTheme(defaultColors);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Header */}
      <header style={{ backgroundColor: 'var(--color-card-background)', borderBottom: `1px solid var(--color-border)` }}>
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push('/dashboard')}
            style={{ color: 'var(--color-text-secondary)' }}
            className="hover:opacity-80"
          >
            ← Back
          </button>
          <h1 className="text-xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
            Settings
          </h1>
          <div className="w-16" /> {/* Spacer */}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b" style={{ borderColor: 'var(--color-border)' }}>
          <button
            onClick={() => setActiveTab('general')}
            className={`px-4 py-2 font-medium transition ${
              activeTab === 'general' ? 'border-b-2' : ''
            }`}
            style={{
              color: activeTab === 'general' ? 'var(--color-accent)' : 'var(--color-text-secondary)',
              borderColor: activeTab === 'general' ? 'var(--color-accent)' : 'transparent',
            }}
          >
            General
          </button>
          <button
            onClick={() => setActiveTab('theme')}
            className={`px-4 py-2 font-medium transition ${
              activeTab === 'theme' ? 'border-b-2' : ''
            }`}
            style={{
              color: activeTab === 'theme' ? 'var(--color-accent)' : 'var(--color-text-secondary)',
              borderColor: activeTab === 'theme' ? 'var(--color-accent)' : 'transparent',
            }}
          >
            Theme & Colors
          </button>
          <button
            onClick={() => setActiveTab('reader')}
            className={`px-4 py-2 font-medium transition ${
              activeTab === 'reader' ? 'border-b-2' : ''
            }`}
            style={{
              color: activeTab === 'reader' ? 'var(--color-accent)' : 'var(--color-text-secondary)',
              borderColor: activeTab === 'reader' ? 'var(--color-accent)' : 'transparent',
            }}
          >
            Reader Mode
          </button>
        </div>

        {/* General Tab */}
        {activeTab === 'general' && (
          <div className="space-y-6">
            <div className="p-6 rounded-xl" style={{ backgroundColor: 'var(--color-card-background)', border: `1px solid var(--color-border)` }}>
              <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
                Account
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full px-4 py-2 rounded-lg opacity-60"
                    style={{ backgroundColor: 'var(--color-background)', border: `1px solid var(--color-border)`, color: 'var(--color-text-primary)' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
                    Name
                  </label>
                  <input
                    type="text"
                    value={user.name || ''}
                    placeholder="Your name"
                    className="w-full px-4 py-2 rounded-lg"
                    style={{ backgroundColor: 'var(--color-background)', border: `1px solid var(--color-border)`, color: 'var(--color-text-primary)' }}
                  />
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl" style={{ backgroundColor: 'var(--color-card-background)', border: `1px solid var(--color-border)` }}>
              <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
                Danger Zone
              </h2>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition"
              >
                Sign Out
              </button>
            </div>
          </div>
        )}

        {/* Theme Tab */}
        {activeTab === 'theme' && (
          <div className="space-y-6">
            {/* Preset Themes */}
            <div className="p-6 rounded-xl" style={{ backgroundColor: 'var(--color-card-background)', border: `1px solid var(--color-border)` }}>
              <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
                Preset Themes
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {availableThemes.map((themeName) => (
                  <button
                    key={themeName}
                    onClick={() => {
                      setTheme(themeName);
                      setCustomColors(themes[themeName].colors);
                    }}
                    className={`p-4 rounded-lg border-2 transition ${
                      currentTheme === themeName ? 'ring-2' : ''
                    }`}
                    style={{
                      backgroundColor: themes[themeName].colors.cardBackground,
                      borderColor: currentTheme === themeName ? themes[themeName].colors.accent : themes[themeName].colors.border,
                      color: themes[themeName].colors.textPrimary,
                    }}
                  >
                    <div className="font-medium mb-2">{themes[themeName].name}</div>
                    <div className="flex gap-1">
                      <div className="w-6 h-6 rounded" style={{ backgroundColor: themes[themeName].colors.background }} />
                      <div className="w-6 h-6 rounded" style={{ backgroundColor: themes[themeName].colors.cardBackground }} />
                      <div className="w-6 h-6 rounded" style={{ backgroundColor: themes[themeName].colors.accent }} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Colors */}
            <div className="p-6 rounded-xl" style={{ backgroundColor: 'var(--color-card-background)', border: `1px solid var(--color-border)` }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold" style={{ color: 'var(--color-text-primary)' }}>
                  Custom Colors
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={resetToDefault}
                    className="px-3 py-1 text-sm rounded-lg"
                    style={{ backgroundColor: 'var(--color-background)', border: `1px solid var(--color-border)`, color: 'var(--color-text-secondary)' }}
                  >
                    Reset
                  </button>
                  <button
                    onClick={applyCustomTheme}
                    className="px-3 py-1 text-sm rounded-lg text-white"
                    style={{ backgroundColor: 'var(--color-accent)' }}
                  >
                    Apply
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(customColors).map(([key, value]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium mb-2 capitalize" style={{ color: 'var(--color-text-primary)' }}>
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={value}
                        onChange={(e) => handleColorChange(key as keyof typeof customColors, e.target.value)}
                        className="w-12 h-10 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={value}
                        onChange={(e) => handleColorChange(key as keyof typeof customColors, e.target.value)}
                        className="flex-1 px-3 py-2 rounded-lg font-mono text-sm"
                        style={{ backgroundColor: 'var(--color-background)', border: `1px solid var(--color-border)`, color: 'var(--color-text-primary)' }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-lg" style={{ backgroundColor: 'var(--color-background)', border: `1px solid var(--color-border)` }}>
                <p className="text-sm mb-2" style={{ color: 'var(--color-text-secondary)' }}>
                  Preview:
                </p>
                <div className="space-y-2">
                  <div className="p-3 rounded" style={{ backgroundColor: customColors.cardBackground, border: `1px solid ${customColors.border}` }}>
                    <p style={{ color: customColors.textPrimary }}>Primary text</p>
                    <p style={{ color: customColors.textSecondary }}>Secondary text</p>
                    <p style={{ color: customColors.textMuted }}>Muted text</p>
                  </div>
                  <button
                    className="px-4 py-2 rounded-lg text-white font-medium"
                    style={{ backgroundColor: customColors.accent }}
                  >
                    Accent Button
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reader Mode Tab */}
        {activeTab === 'reader' && (
          <div className="p-6 rounded-xl" style={{ backgroundColor: 'var(--color-card-background)', border: `1px solid var(--color-border)` }}>
            <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text-primary)' }}>
              Reader Mode Preferences
            </h2>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Reader mode settings will be available here. Configure font, size, line height, and reading width for mobile reading.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
