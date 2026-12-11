import React from 'react';
import { Mail, Download, Linkedin } from 'lucide-react';
import cvData from '../cv-data';

const Footer: React.FC = () => {
  const { name, contacts } = cvData.profile;
  const email = contacts.find((c) => c.type === 'email');
  const linkedin = contacts.find((c) => c.type === 'linkedin');
  return (
    <footer>
      <section id="contact" aria-labelledby="contact-title" className="bg-band text-on-band dark:border-t dark:border-rule/15">
        <div className="wrap section">
          <h2 id="contact-title" className="display text-[2.25rem] sm:text-5xl">Parliamone.</h2>
          {email && (
            <a href={email.url} className="mt-6 inline-block break-all text-xl underline decoration-on-band/40 underline-offset-[0.2em] hover:decoration-on-band">
              {email.value}
            </a>
          )}
          <div className="no-print mt-8 grid max-w-md grid-cols-2 gap-3">
            {email && (
              <a href={email.url} className="btn bg-on-band text-band hover:bg-on-band/85">
                <Mail className="h-5 w-5" aria-hidden="true" /> Scrivimi
              </a>
            )}
            <a href="#/pdf" className="btn text-on-band ring-1 ring-inset ring-on-band/60 hover:bg-on-band/10">
              <Download className="h-5 w-5" aria-hidden="true" /> CV in PDF
            </a>
          </div>
          {linkedin && (
            <a href={linkedin.url} target="_blank" rel="noopener noreferrer" className="no-print link mt-3 text-on-band decoration-on-band/40 hover:decoration-on-band">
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
