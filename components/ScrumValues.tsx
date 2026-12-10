import React from 'react';
import cvData from '../cv-data';

const WhereIApplyIt: React.FC = () => {
  const { title, items } = cvData.whereIApplyIt;
  return (
    <div id="where-i-apply-it" className="grid gap-6 lg:grid-cols-12 lg:gap-x-12">
      <h2 className="heading lg:col-span-5">{title}</h2>
      <ul className="border-t border-rule/25 lg:col-span-7">
        {items.map((item) => (
          <li key={item} className="border-b border-rule/15 py-3.5 text-lg">{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default WhereIApplyIt;
