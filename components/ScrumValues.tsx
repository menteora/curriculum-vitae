import React from 'react';
import cvData from '../cv-data';

const WhereIApplyIt: React.FC = () => {
  const { title, items } = cvData.whereIApplyIt;
  return (
    <div id="where-i-apply-it">
      <h2 className="display text-3xl sm:text-4xl">{title}</h2>
      <ul className="mt-6 border-t-2 border-on-field">
        {items.map((item) => (
          <li key={item} className="border-b border-on-field/30 py-3 text-lg font-semibold">{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default WhereIApplyIt;
