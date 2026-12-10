import React from 'react';
import cvData from '../cv-data';

// Registro: data a sinistra in cifre tabellari, voce a destra.
const Certifications: React.FC = () => (
  <section id="certifications" aria-labelledby="certifications-title" className="section">
    <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-x-12">
      <h2 id="certifications-title" className="heading lg:col-span-5">Formazione e certificazioni</h2>
      <ol className="border-t border-rule/25 lg:col-span-7">
        {cvData.certifications.map((cert) => (
          <li key={cert.name} className="grid grid-cols-[4.5rem_1fr] gap-x-4 border-b border-rule/20 py-4 sm:grid-cols-[7rem_1fr]">
            <span className="num pt-0.5 text-sm font-semibold text-muted sm:text-base">{cert.date}</span>
            <span className="font-medium">{cert.name}</span>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Certifications;
