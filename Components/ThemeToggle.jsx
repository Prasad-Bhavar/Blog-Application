'use client';

import { useEffect, useState } from 'react';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    const shouldUseDark = storedTheme === 'dark';

    document.documentElement.classList.toggle('dark', shouldUseDark);
    setIsDark(shouldUseDark);
  }, []);

  const handleToggle = () => {
    const nextThemeIsDark = !isDark;
    document.documentElement.classList.toggle('dark', nextThemeIsDark);
    localStorage.setItem('theme', nextThemeIsDark ? 'dark' : 'light');
    setIsDark(nextThemeIsDark);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="theme-toggle border border-solid px-3 py-1.5 sm:px-4 sm:py-2 rounded-md"
      aria-label="Toggle dark mode"
    >
      {isDark ? '☀️ Light' : '🌙 Dark'}
    </button>
  );
};

export default ThemeToggle;
