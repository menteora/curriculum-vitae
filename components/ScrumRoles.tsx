import React from 'react';
import cvData, { Trade } from '../cv-data';
import Shape from './ui/Shape';

const WhatValue: React.FC = () => {
  const { title, intro, areas } = cvData.whatValue;
  return (
    <section id="what-value" aria-labelledby="what-value-title" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="what-value-title" className="heading">{title}</h2>
          <p className="lede mt-5 text-muted">{intro}</p>
        </div>
        <ul className="border-t-2 border-ink lg:col-span-7">
          {areas.map((area) => (
            <li key={area.name} className="flex items-center gap-4 border-b border-rule/20 py-4 text-lg font-semibold sm:text-xl">
              <Shape trade={area.trade as Trade} className="h-5 w-5" />
              {area.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WhatValue;
