import React from 'react';
import cvData from '../cv-data';

const WhoIHelp: React.FC = () => {
  const { title, items } = cvData.whoIHelp;
  return (
    <div id="who-i-help" className="grid gap-6 lg:grid-cols-12 lg:gap-x-12">
      <h2 className="heading lg:col-span-5">{title}</h2>
      <ul className="border-t border-rule/25 lg:col-span-7">
        {items.map((item) => (
          <li key={item} className="border-b border-rule/15 py-3.5 text-lg">{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default WhoIHelp;
