import React from 'react';
import cvData, { Trade } from '../cv-data';
import Shape, { tradeLabel } from './ui/Shape';

const WhatResults: React.FC = () => {
  const { title, items } = cvData.whatResults;
  return (
    <section id="what-results" aria-labelledby="what-results-title" className="section bg-sheet">
      <div className="wrap">
        <h2 id="what-results-title" className="heading">{title}</h2>
        <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.text} className="flex gap-4 border-t border-rule/20 py-6">
              <Shape trade={item.trade as Trade} className="mt-1.5 h-5 w-5" title={tradeLabel[item.trade as Trade]} />
              <p className="max-w-measure">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WhatResults;
