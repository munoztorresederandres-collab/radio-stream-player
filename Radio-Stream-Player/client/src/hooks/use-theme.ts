import { useState, useEffect } from 'react';
import { THEME_COLORS, DEFAULT_THEME_COLOR, ThemeColor } from '@/lib/theme';

export function useTheme() {
  const [activeColor, setActiveColor] = useState<ThemeColor>(() => {
    try {
      const stored = localStorage.getItem('radio-theme-color');
      if (stored) {
        const parsed = JSON.parse(stored);
        const match = THEME_COLORS.find(c => c.value === parsed.value);
        if (match) return match;
      }
    } catch (e) {
      console.error('Failed to parse theme from localStorage', e);
    }
    return DEFAULT_THEME_COLOR;
  });

  const [themeMode, setThemeMode] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('radio-theme-mode') as 'light' | 'dark') || 'dark';
  });

  useEffect(() => {
    // Apply the color to the root element's CSS variables
    document.documentElement.style.setProperty('--primary', activeColor.value);
    
    // Calculate a suitable foreground color
    // For these bright neon colors, dark foreground is generally best
    document.documentElement.style.setProperty('--primary-foreground', '240 10% 4%');
    
    // Persist to local storage
    localStorage.setItem('radio-theme-color', JSON.stringify(activeColor));
  }, [activeColor]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(themeMode);
    localStorage.setItem('radio-theme-mode', themeMode);
  }, [themeMode]);

  return { 
    activeColor, 
    setActiveColor, 
    availableColors: THEME_COLORS,
    themeMode,
    setThemeMode
  };
}
