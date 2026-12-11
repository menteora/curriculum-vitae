import { useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Profile from './components/Profile';
import NavigationMenu from './components/NavigationMenu';
import WhyMission from './components/ProductGoal';
import WhatValue from './components/ScrumRoles';
import WhatResults from './components/Increment';
import HowMethod from './components/SprintBackpack';
import HowCompetencies from './components/QualitiesBacklog';
import HowPrinciples from './components/DefinitionOfDone';
import WhoIHelp from './components/Retrospective';
import WhereIApplyIt from './components/ScrumValues';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

// Exporters (jsPDF, docx) load only when a download is requested, via #/pdf or #/docx.
// Every other hash is a plain in-page anchor (#experience, #top...), so section links can be shared.
const exporters: Record<string, () => Promise<void>> = {
  '#/pdf': () => import('./utils/downloader').then((m) => m.handleDownloadPdf()),
  '#/docx': () => import('./utils/downloader').then((m) => m.handleDownloadDocx()),
};
let exporting = false;

const MainContent = () => (
  <>
    <a href="#pdf-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
      Vai al contenuto
    </a>
    <Header />
    <main id="pdf-content" tabIndex={-1} className="outline-none">
      <div id="top">
        <Profile />
        <NavigationMenu />
        <WhyMission />
        <Experience />
        <WhatResults />
        <WhatValue />
        <HowMethod />
        <HowCompetencies />
        <HowPrinciples />
        <Certifications />
        <Testimonials />
        <section aria-label="Per chi e dove" className="border-t border-rule/10">
          <div className="wrap section grid gap-12 md:grid-cols-2 lg:grid-cols-1 lg:gap-16">
            <WhoIHelp />
            <WhereIApplyIt />
          </div>
        </section>
      </div>
    </main>
    <Footer />
  </>
);

function App() {
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const onHash = () => {
      const run = exporters[window.location.hash];
      if (!run || exporting) return;
      exporting = true;
      setBusy(true);
      run().finally(() => {
        // Drop the export hash so the same link works again.
        history.replaceState(null, '', window.location.pathname + window.location.search);
        exporting = false;
        setBusy(false);
      });
    };
    onHash();
    // Shared links such as /#testimonials: the section exists only after render, and
    // its position settles only once the web fonts are in.
    const target = window.location.hash.slice(1);
    if (target && !exporters[window.location.hash]) {
      document.fonts.ready.then(() =>
        document.getElementById(decodeURIComponent(target))?.scrollIntoView({ behavior: 'instant' as ScrollBehavior }),
      );
    }
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <ThemeProvider>
      {busy && (
        <div role="status" className="no-print fixed inset-x-0 bottom-4 z-30 mx-auto w-fit rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper shadow-[0_8px_24px_rgb(0_0_0/0.25)]">
          Preparo il documento…
        </div>
      )}
      <MainContent />
    </ThemeProvider>
  );
}

export default App;
