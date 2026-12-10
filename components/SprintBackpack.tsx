import React from 'react';
import { RotateCw } from 'lucide-react';
import cvData from '../cv-data';

// Il ciclo PDCA: quattro lettere grandi su campo ocra; la sequenza qui porta informazione.
const letters = ['P', 'D', 'C', 'A'];
const english = ['Plan', 'Do', 'Check', 'Act'];

const HowMethod: React.FC = () => {
  const { title, intro, pdca } = cvData.howMethod;
  return (
    <section id="how-method" aria-labelledby="how-method-title" className="bg-ochre text-[#141416]">
      <div className="wrap section">
        <div className="grid gap-6 lg:grid-cols-12">
          <h2 id="how-method-title" className="heading lg:col-span-5">{title}</h2>
          <p className="lede max-w-measure lg:col-span-7">{intro}</p>
        </div>
        <ol className="mt-12 grid border-t-2 border-[#141416] sm:grid-cols-2 lg:grid-cols-4">
          {pdca.map((phase, i) => (
            <li key={phase.title} className="border-b border-[#141416]/25 py-6 sm:pr-6 lg:border-b-0 lg:border-r lg:py-8 lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
              <div className="flex items-baseline gap-3">
                <span className="display text-7xl" aria-hidden="true">{letters[i]}</span>
                <span className="text-sm font-semibold">{english[i]}</span>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight">
                {phase.title.charAt(0) + phase.title.slice(1).toLowerCase()}
              </h3>
              <p className="mt-1 font-medium">{phase.subtitle}</p>
              <ul className="mt-4 space-y-2.5 text-[0.98rem]">
                {phase.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-[#141416]" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-6 flex items-center gap-2 font-semibold">
          <RotateCw className="h-5 w-5" aria-hidden="true" />
          E il ciclo ricomincia, ogni Sprint.
        </p>
      </div>
    </section>
  );
};

export default HowMethod;
