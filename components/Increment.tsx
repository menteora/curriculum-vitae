import React from 'react';
import cvData from '../cv-data';

const WhatResults: React.FC = () => {
  const { title, items } = cvData.whatResults;
  return (
    <section id="what-results" aria-labelledby="what-results-title" className="section bg-sheet">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-x-12">
        <h2 id="what-results-title" className="heading aside lg:col-span-5">{title}</h2>
        <ul className="grid gap-x-12 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-1">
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
