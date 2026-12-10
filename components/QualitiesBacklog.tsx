import React from 'react';
import cvData from '../cv-data';

const HowCompetencies: React.FC = () => {
  const { title, items } = cvData.howCompetencies;
  return (
    <section id="how-competencies" aria-labelledby="how-competencies-title" className="section">
      <div className="wrap">
        <h2 id="how-competencies-title" className="heading">{title}</h2>
        <ul className="mt-10 border-t-2 border-ink sm:grid sm:grid-cols-2 sm:gap-x-12">
          {items.map((q) => (
            <li key={q.name} className="border-b border-rule/20 py-4 text-lg font-semibold sm:text-xl">
              {q.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HowCompetencies;
