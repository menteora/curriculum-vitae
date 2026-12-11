import React, { useState } from 'react';
import { Linkedin } from 'lucide-react';
import cvData from '../cv-data';

// La voce in corsivo serif sta qui: una frase per referenza, citata alla lettera; il testo intero si apre a richiesta.
const Quote: React.FC<{ msg: (typeof cvData.testimonials)[number] }> = ({ msg }) => {
  const [open, setOpen] = useState(false);
  const id = `ref-${msg.name.replace(/\W+/g, '-').toLowerCase()}`;
  return (
    <figure className="border-t border-rule/25 pt-6">
      <blockquote>
        <p className="max-w-[34ch] font-serif text-[1.5rem] italic leading-[1.3] sm:text-[1.75rem]">
          <span className="text-accent" aria-hidden="true">“</span>
          {msg.highlight}
          <span className="text-accent" aria-hidden="true">”</span>
        </p>
      </blockquote>
      <figcaption className="mt-5 text-sm">
        <span className="block text-base font-semibold">{msg.name}</span>
        <span className="block text-muted">{msg.role}</span>
        <span className="block text-muted">{msg.relation} · <span className="num">{msg.date}</span></span>
      </figcaption>
      <div className="no-print mt-2 flex flex-wrap gap-x-6">
        <button type="button" className="link" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
          {open ? 'Chiudi la referenza' : 'Leggi la referenza completa'}
        </button>
        <a href={msg.url} target="_blank" rel="noopener noreferrer" className="link">
          <Linkedin className="h-4 w-4" aria-hidden="true" /> Vedi su LinkedIn
        </a>
      </div>
      <blockquote id={id} hidden={!open} className="mt-3 max-w-measure whitespace-pre-line text-muted">
        {msg.text}
      </blockquote>
    </figure>
  );
};

const Testimonials: React.FC = () => (
  <section id="testimonials" aria-labelledby="testimonials-title" className="section bg-sheet">
    <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-x-12">
      <h2 id="testimonials-title" className="heading aside lg:col-span-5">Dicono di me</h2>
      <div className="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:col-span-7 lg:grid-cols-1">
        {cvData.testimonials.map((msg) => (
          <Quote key={msg.name} msg={msg} />
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
