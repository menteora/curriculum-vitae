import React from 'react';
import cvData from '../cv-data';

const HowCompetencies: React.FC = () => {
  const { title, items } = cvData.howCompetencies;
  return (
    <section id="how-competencies" aria-labelledby="how-competencies-title" className="section">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-x-12">
        <h2 id="how-competencies-title" className="heading lg:col-span-5">{title}</h2>
        <ul className="border-t border-rule/25 sm:grid sm:grid-cols-2 sm:gap-x-12 lg:col-span-7">
          {items.map((q) => (
            <li key={q.name} className="border-b border-rule/20 py-4 text-lg">
              {q.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HowCompetencies;
