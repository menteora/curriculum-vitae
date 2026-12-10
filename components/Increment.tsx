import React from 'react';
import cvData from '../cv-data';

const WhatResults: React.FC = () => {
  const { title, items } = cvData.whatResults;
  return (
    <section id="what-results" aria-labelledby="what-results-title" className="section bg-sheet">
      <div className="wrap">
        <h2 id="what-results-title" className="heading">{title}</h2>
        <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.text} className="border-t border-rule/20 py-6">
              <p className="max-w-measure">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WhatResults;
