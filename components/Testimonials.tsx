import React, { useState } from 'react';
import { Linkedin } from 'lucide-react';
import cvData from '../cv-data';

const LIMIT = 260;

const excerpt = (text: string) => {
  if (text.length <= LIMIT) return text;
  const cut = text.slice(0, LIMIT);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.]$/, '') + '…';
};

const Quote: React.FC<{ msg: (typeof cvData.testimonials)[number] }> = ({ msg }) => {
  const [open, setOpen] = useState(false);
  const long = msg.text.length > LIMIT;
  const id = `ref-${msg.name.replace(/\W+/g, '-').toLowerCase()}`;
  return (
    <figure className="flex flex-col border-t border-rule/25 pt-5">
      <span className="display block h-8 text-6xl leading-none text-accent" aria-hidden="true">“</span>
      <blockquote id={id} className="whitespace-pre-line leading-relaxed">
        {open || !long ? msg.text : excerpt(msg.text)}
      </blockquote>
      {long && (
        <button
          type="button"
          className="no-print link mt-1 self-start font-semibold"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Mostra meno' : 'Leggi tutto'}
        </button>
      )}
      <figcaption className="mt-4 text-sm">
        <span className="block text-base font-semibold">{msg.name}</span>
        <span className="block text-muted">{msg.role}</span>
        <span className="block text-muted">{msg.relation} · <span className="num">{msg.date}</span></span>
        <a href={msg.url} target="_blank" rel="noopener noreferrer" className="link text-sm">
          <Linkedin className="h-4 w-4" aria-hidden="true" /> Raccomandazione su LinkedIn
        </a>
      </figcaption>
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
