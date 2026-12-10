import React from 'react';
import cvData, { Trade } from '../cv-data';
import Shape from './ui/Shape';

// Competenze come parole di un manifesto, separate dai tre segni.
const HowCompetencies: React.FC = () => {
  const { title, items } = cvData.howCompetencies;
  return (
    <section id="how-competencies" aria-labelledby="how-competencies-title" className="section">
      <div className="wrap">
        <h2 id="how-competencies-title" className="heading">{title}</h2>
        <ul className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 sm:gap-y-4">
          {items.map((q) => (
            <li key={q.name} className="flex items-center gap-3 pr-4">
              <Shape trade={q.trade as Trade} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="text-2xl font-bold tracking-tight sm:text-4xl">{q.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HowCompetencies;
