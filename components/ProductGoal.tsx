import React from 'react';
import cvData from '../cv-data';

// La missione: la voce in prima persona, in corsivo serif.
const WhyMission: React.FC = () => {
  const { title, statements } = cvData.whyMission;
  return (
    <section id="why-mission" aria-labelledby="why-mission-title" className="border-t border-rule/10 bg-sheet">
      <div className="wrap section grid gap-8 lg:grid-cols-12 lg:gap-x-12">
        <h2 id="why-mission-title" className="heading aside lg:col-span-5">
          {title}
        </h2>
        <div className="space-y-6 lg:col-span-7">
          {statements.map((s) => (
            <p key={s} className="max-w-[28ch] font-serif text-[1.75rem] italic leading-[1.3] sm:text-4xl sm:leading-[1.3] lg:text-[2.5rem]">
              {s}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyMission;
