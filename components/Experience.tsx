import React from 'react';
import cvData, { Trade } from '../cv-data';
import Shape from './ui/Shape';

// Ruoli con durata tra parentesi, es. "Scrum Master (7+ anni)".
const splitRole = (role: string) => {
  const m = role.match(/^(.*?)\s*\(([^)]*anni[^)]*)\)\s*$/);
  return m ? { name: m[1], span: m[2] } : { name: role, span: '' };
};

const roleTrade = (name: string): Trade | null => {
  const n = name.toLowerCase();
  if (n.includes('sistemi') || n.includes('sviluppo') || n.includes('python')) return 'it';
  if (n.includes('scrum') || n.includes('agil')) return 'method';
  if (n.includes('happiness') || n.includes('d&i') || n.includes('comitato')) return 'people';
  return null;
};

const Experience: React.FC = () => (
  <section id="experience" aria-labelledby="experience-title" className="section">
    <div className="wrap">
      <h2 id="experience-title" className="heading">Esperienza</h2>
      <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
        {cvData.experience.map((exp) => (
          <article key={exp.company}>
            <h3 className="border-b-2 border-ink pb-3 text-2xl font-bold tracking-tight">{exp.company}</h3>
            <ul>
              {exp.roles.map((role) => {
                const { name, span } = splitRole(role);
                const trade = roleTrade(name);
                return (
                  <li key={role} className="flex items-start gap-3 border-b border-rule/20 py-4">
                    {trade ? <Shape trade={trade} className="mt-1 h-4 w-4" /> : <span className="mt-1 h-4 w-4 shrink-0" />}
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
