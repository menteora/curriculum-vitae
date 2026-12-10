import React from 'react';
import { Mail, Download, Linkedin, Github, FileText, MapPin } from 'lucide-react';
import cvData from '../cv-data';

const Profile: React.FC = () => {
  const { name, title, location, avatarUrl, contacts } = cvData.profile;
  const email = contacts.find((c) => c.type === 'email');
  const linkedin = contacts.find((c) => c.type === 'linkedin');
  const github = contacts.find((c) => c.type === 'github');
  const avatar = avatarUrl.startsWith('/') ? `${import.meta.env.BASE_URL}${avatarUrl.slice(1)}` : avatarUrl;

  return (
    <section id="profile" aria-labelledby="profile-name">
      <div className="wrap grid gap-x-16 gap-y-8 pb-14 pt-8 sm:pt-12 lg:grid-cols-12 lg:items-end lg:pb-20 lg:pt-20">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-4">
            <img
              src={avatar}
              alt={`Foto di ${name}`}
              width={200}
              height={200}
              className="h-16 w-16 rounded-full object-cover sm:h-20 sm:w-20"
            />
            <p className="flex items-center gap-1.5 text-sm text-muted sm:text-base">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {location}
            </p>
          </div>

          <h1 id="profile-name" className="display mt-6 text-[2.75rem] sm:text-6xl lg:text-[4.25rem]">
            {name}
          </h1>
          <p className="lede mt-4 max-w-[34ch] text-muted">{title}</p>

          <div className="no-print mt-8 grid max-w-md grid-cols-2 gap-3">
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

        <ul className="border-t border-rule/25 lg:col-span-5" aria-label="Ruoli ed esperienza">
          {cvData.trades.map((t) => (
            <li key={t.key} className="flex items-baseline gap-3 border-b border-rule/20 py-3.5">
              <span className="font-semibold">{t.name}</span>
              <span className="ml-auto text-right text-sm text-muted">
                <span className="num text-base font-bold text-ink">{t.years}</span> anni
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Profile;
