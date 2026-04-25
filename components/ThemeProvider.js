'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
  fontSize: 'md',
  setFontSize: () => {},
  reduceMotion: false,
  toggleReduceMotion: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [fontSize, setFontSizeState] = useState('md');
  const [reduceMotion, setReduceMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    const savedFontSize = localStorage.getItem('portfolio-font') || 'md';
    const savedMotion = localStorage.getItem('portfolio-motion') === 'true';

    setTheme(savedTheme);
    setFontSizeState(savedFontSize);
    setReduceMotion(savedMotion);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    const body = document.body;

    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Font size
    body.classList.remove('font-sm', 'font-md', 'font-lg', 'font-xl');
    body.classList.add(`font-${fontSize}`);

    // Reduce motion
    if (reduceMotion) {
      body.classList.add('reduce-motion');
    } else {
      body.classList.remove('reduce-motion');
    }
  }, [theme, fontSize, reduceMotion, mounted]);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('portfolio-theme', next);
  };

  const setFontSize = (size) => {
    setFontSizeState(size);
    localStorage.setItem('portfolio-font', size);
  };

  const toggleReduceMotion = () => {
    const next = !reduceMotion;
    setReduceMotion(next);
    localStorage.setItem('portfolio-motion', String(next));
  };

  if (!mounted) return <>{children}</>;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, fontSize, setFontSize, reduceMotion, toggleReduceMotion }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
