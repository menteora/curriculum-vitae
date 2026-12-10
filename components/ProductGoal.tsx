import React from 'react';
import cvData from '../cv-data';

// La missione: un manifesto pieno in vermiglio.
const WhyMission: React.FC = () => {
  const { title, statements } = cvData.whyMission;
  return (
    <section id="why-mission" aria-labelledby="why-mission-title" className="relative overflow-hidden bg-vermilion text-on-field">
      <svg viewBox="0 0 100 100" className="absolute -bottom-10 -left-16 hidden w-[22rem] lg:block" aria-hidden="true">
        <polygon points="50,0 100,100 0,100" fill="#E8660A" />
      </svg>
      <div className="wrap section relative grid gap-8 lg:grid-cols-12">
        <h2 id="why-mission-title" className="sr-only text-lg font-semibold lg:not-sr-only lg:col-span-3 lg:pt-3">
          {title}
        </h2>
        <div className="space-y-6 lg:col-span-9">
          {statements.map((s) => (
            <p key={s} className="display text-[2rem] leading-[1.08] sm:text-5xl lg:text-[3.75rem]">
              {s}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyMission;
