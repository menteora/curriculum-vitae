import React from 'react';
import cvData from '../cv-data';

// La missione: un manifesto pieno in vermiglio.
const WhyMission: React.FC = () => {
  const { title, statements } = cvData.whyMission;
  return (
    <section id="why-mission" aria-labelledby="why-mission-title" className="border-t border-rule/10 bg-sheet">
      <div className="wrap section grid gap-8 lg:grid-cols-12 lg:gap-x-12">
        <h2 id="why-mission-title" className="heading lg:col-span-5">
          {title}
        </h2>
        <div className="space-y-6 lg:col-span-7">
          {statements.map((s) => (
            <p key={s} className="max-w-[30ch] text-2xl font-medium leading-snug tracking-[-0.01em] sm:text-3xl lg:text-[2.25rem]">
              {s}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyMission;
