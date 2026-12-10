import React, { createContext, useState, useEffect, useRef, ReactNode } from 'react';

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
}

interface ThemeContextProps {
  theme: Theme;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextProps>({
  theme: Theme.LIGHT,
  toggleTheme: () => {},
});

// FIX: Define a dedicated interface for ThemeProvider props to improve type safety and clarity, which can resolve complex type inference issues.
interface ThemeProviderProps {
  children: ReactNode;
}

// FIX: Explicitly type ThemeProvider as a React.FC to resolve type inference issues.
export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // index.html applies the saved or system theme before first paint; start from it.
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? Theme.DARK : Theme.LIGHT,
  );
  const userChose = useRef(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === Theme.DARK);
    if (userChose.current) window.localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    userChose.current = true;
    setTheme((prevTheme) => (prevTheme === Theme.LIGHT ? Theme.DARK : Theme.LIGHT));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
