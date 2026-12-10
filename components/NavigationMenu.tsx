import React from 'react';
import cvData from '../cv-data';

// Indice delle sezioni per schermi piccoli: una striscia scorrevole a portata di pollice.
const NavigationMenu: React.FC = () => (
  <nav aria-label="Sezioni" className="no-print border-y border-rule/15 lg:hidden">
    <ul className="wrap flex gap-2 overflow-x-auto py-2 [scrollbar-width:none]">
      {cvData.navigation.map((item) => (
        <li key={item.targetId} className="shrink-0">
          <a
            href={`#${item.targetId}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(item.targetId)?.scrollIntoView();
            }}
            className="inline-flex min-h-[2.75rem] items-center rounded-full px-4 text-sm font-semibold ring-1 ring-inset ring-rule/25 transition-colors hover:bg-ink hover:text-paper"
          >
            {item.title}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

export default NavigationMenu;
