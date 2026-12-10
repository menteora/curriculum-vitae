import React from 'react';
import { Mail, Download, Linkedin } from 'lucide-react';
import cvData from '../cv-data';

const Footer: React.FC = () => {
  const { name, contacts } = cvData.profile;
  const email = contacts.find((c) => c.type === 'email');
  const linkedin = contacts.find((c) => c.type === 'linkedin');
  return (
    <footer>
      <section id="contact" aria-labelledby="contact-title" className="bg-ink text-paper">
        <div className="wrap section">
          <h2 id="contact-title" className="display text-[2.75rem] sm:text-6xl lg:text-7xl">Parliamone.</h2>
          {email && (
            <a href={email.url} className="mt-6 inline-block break-all text-xl font-semibold underline decoration-paper/40 underline-offset-[0.2em] hover:decoration-paper sm:text-3xl">
              {email.value}
            </a>
          )}
          <div className="no-print mt-8 grid max-w-md grid-cols-2 gap-3">
            {email && (
              <a href={email.url} className="btn bg-paper text-ink hover:bg-ochre hover:text-[#141416]">
                <Mail className="h-5 w-5" aria-hidden="true" /> Scrivimi
              </a>
            )}
            <a href="#/pdf" className="btn bg-paper text-ink hover:bg-ochre hover:text-[#141416]">
              <Download className="h-5 w-5" aria-hidden="true" /> CV in PDF
            </a>
          </div>
          {linkedin && (
            <a href={linkedin.url} target="_blank" rel="noopener noreferrer" className="no-print link mt-3 decoration-paper/40 hover:decoration-paper">
              <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
            </a>
          )}
        </div>
      </section>
      <div className="wrap flex flex-col gap-1 py-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {name}</p>
        <p>Questo sito non usa cookie di tracciamento.</p>
      </div>
    </footer>
  );
};

export default Footer;
