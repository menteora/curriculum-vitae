import React from 'react';
import cvData from '../cv-data';

// La missione: un paragrafo d'attacco. Il corsivo serif è riservato alle referenze.
const WhyMission: React.FC = () => {
  const { title, statements } = cvData.whyMission;
  return (
    <section id="why-mission" aria-labelledby="why-mission-title" className="border-t border-rule/10 bg-sheet">
      <div className="wrap section grid gap-8 lg:grid-cols-12 lg:gap-x-12">
        <h2 id="why-mission-title" className="heading aside lg:col-span-5">
          {title}
        </h2>
        <div className="space-y-4 lg:col-span-7">
          {statements.map((s) => (
            <p key={s} className="lede max-w-measure">
              {s}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyMission;
