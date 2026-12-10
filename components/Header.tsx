import React, { useEffect, useRef, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { Theme } from '../context/ThemeContext';
import cvData from '../cv-data';
import Shape from './ui/Shape';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [visible, setVisible] = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y < lastY.current || y < 80);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`no-print sticky top-0 z-20 border-b border-rule/15 bg-paper/90 backdrop-blur-md transition-transform duration-300 ease-out ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="wrap flex h-14 items-center gap-4">
        <a href="#top" className="flex min-h-[2.75rem] items-center gap-2.5 font-bold tracking-tight" aria-label="Torna all'inizio">
          <span className="flex -space-x-1" aria-hidden="true">
            <Shape trade="it" className="h-3.5 w-3.5" />
            <Shape trade="method" className="h-3.5 w-3.5" />
            <Shape trade="people" className="h-3.5 w-3.5" />
          </span>
          <span>{cvData.profile.name}</span>
        </a>
        <nav aria-label="Sezioni" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {cvData.navigation.map((item) => (
              <li key={item.targetId}>
                <a
                  href={`#${item.targetId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(item.targetId)?.scrollIntoView();
                  }}
                  className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-ink hover:text-paper"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          onClick={toggleTheme}
          className="ml-auto grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-ink hover:text-paper lg:ml-2"
          aria-label={theme === Theme.LIGHT ? 'Passa al tema scuro' : 'Passa al tema chiaro'}
        >
          {theme === Theme.LIGHT ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </button>
      </div>
    </header>
  );
};

export default Header;
