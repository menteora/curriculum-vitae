import React from 'react';
import cvData from '../cv-data';

const WhoIHelp: React.FC = () => {
  const { title, items } = cvData.whoIHelp;
  return (
    <div id="who-i-help">
      <h2 className="heading">{title}</h2>
      <ul className="mt-6 border-t border-rule/25">
        {items.map((item) => (
          <li key={item} className="border-b border-rule/15 py-3.5 text-lg">{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default WhoIHelp;
