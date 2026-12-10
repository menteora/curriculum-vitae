import React from 'react';
import { Mail, Download, Linkedin, Github, FileText, MapPin } from 'lucide-react';
import cvData, { Trade } from '../cv-data';
import TradesFigure from './ui/TradesFigure';
import Shape from './ui/Shape';

const Profile: React.FC = () => {
  const { name, title, location, avatarUrl, contacts } = cvData.profile;
  const email = contacts.find((c) => c.type === 'email');
  const linkedin = contacts.find((c) => c.type === 'linkedin');
  const github = contacts.find((c) => c.type === 'github');
  const avatar = avatarUrl.startsWith('/') ? `${import.meta.env.BASE_URL}${avatarUrl.slice(1)}` : avatarUrl;

  return (
    <section id="profile" aria-labelledby="profile-name" className="hero-field overflow-hidden">
      <div className="wrap grid items-center gap-x-12 gap-y-4 pb-12 pt-0 sm:gap-y-6 sm:pt-10 lg:grid-cols-12 lg:pb-20 lg:pt-16">
        <div className="relative -mx-5 bg-sheet py-3 sm:mx-0 sm:bg-transparent sm:py-0 lg:order-2 lg:col-span-5">
          <TradesFigure className="mx-auto block w-[86%] max-w-[24rem] sm:w-full lg:max-w-none" />
        </div>

        <div className="lg:order-1 lg:col-span-7">
          <div className="flex items-center gap-4">
            <img
              src={avatar}
              alt={`Foto di ${name}`}
              width={200}
              height={200}
              className="h-14 w-14 rounded-full object-cover ring-2 ring-ink sm:h-20 sm:w-20"
            />
            <p className="flex items-center gap-1.5 text-sm text-muted sm:text-base">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {location}
            </p>
          </div>

          <h1 id="profile-name" className="display mt-4 text-[3rem] sm:text-7xl lg:text-[5.5rem]">
            {name}
          </h1>
          <p className="lede mt-3 max-w-[34ch] font-medium">{title}</p>

          <ul className="mt-5 border-t-2 border-ink sm:mt-7" aria-label="I tre mestieri">
            {cvData.trades.map((t) => (
              <li key={t.key} className="flex items-center gap-3 border-b border-rule/20 py-2.5 sm:py-3">
                <Shape trade={t.key as Trade} className="h-5 w-5" />
                <span className="font-semibold">{t.name}</span>
                <span className="ml-auto text-right text-sm text-muted">
                  <span className="num text-base font-bold text-ink">{t.years}</span> anni
                </span>
              </li>
            ))}
          </ul>

          <div className="no-print mt-5 grid max-w-md grid-cols-2 gap-3">
            {email && (
              <a href={email.url} className="btn-solid">
                <Mail className="h-5 w-5" aria-hidden="true" />
                Scrivimi
              </a>
            )}
            <a href="#/pdf" className="btn-solid">
              <Download className="h-5 w-5" aria-hidden="true" />
              CV in PDF
            </a>
          </div>
          <ul className="no-print mt-3 flex flex-wrap gap-x-5 text-sm">
            {linkedin && (
              <li>
                <a href={linkedin.url} target="_blank" rel="noopener noreferrer" className="link">
                  <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                </a>
              </li>
            )}
            {github && (
              <li>
                <a href={github.url} target="_blank" rel="noopener noreferrer" className="link">
                  <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                </a>
              </li>
            )}
            <li>
              <a href="#/docx" className="link">
                <FileText className="h-4 w-4" aria-hidden="true" /> Versione Word
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Profile;
