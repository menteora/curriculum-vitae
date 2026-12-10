import React from 'react';
import cvData from '../cv-data';

const HowPrinciples: React.FC = () => {
  const { definitionOfValue } = cvData.howPrinciples;
  return (
    <section id="how-principles" aria-labelledby="how-principles-title" className="section bg-sheet">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-5">
          <h2 id="how-principles-title" className="heading">
            {definitionOfValue.title.charAt(0).toUpperCase() + definitionOfValue.title.slice(1)}
          </h2>
        </div>
        <div className="lg:col-span-7">
          <p className="lede font-semibold">{definitionOfValue.subtitle}</p>
          <ul className="mt-6 border-t border-rule/25">
            {definitionOfValue.items.map((item) => (
              <li key={item} className="border-b border-rule/20 py-4 text-lg sm:text-xl">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default HowPrinciples;
