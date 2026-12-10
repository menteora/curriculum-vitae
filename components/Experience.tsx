import React from 'react';
import cvData from '../cv-data';

// Ruoli con durata tra parentesi, es. "Scrum Master (7+ anni)".
const splitRole = (role: string) => {
  const m = role.match(/^(.*?)\s*\(([^)]*anni[^)]*)\)\s*$/);
  return m ? { name: m[1], span: m[2] } : { name: role, span: '' };
};

const Experience: React.FC = () => (
  <section id="experience" aria-labelledby="experience-title" className="section">
    <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-x-12">
      <h2 id="experience-title" className="heading lg:col-span-5">Esperienza</h2>
      <div className="grid gap-12 lg:col-span-7">
        {cvData.experience.map((exp) => (
          <article key={exp.company}>
            <h3 className="border-b border-rule/25 pb-3 text-xl font-semibold tracking-tight">{exp.company}</h3>
            <ul>
              {exp.roles.map((role) => {
                const { name, span } = splitRole(role);
                return (
                  <li key={role} className="flex items-baseline gap-3 border-b border-rule/20 py-4">
                    <span className="font-medium">{name}</span>
                    {span && <span className="num ml-auto shrink-0 pl-3 text-muted">{span}</span>}
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
