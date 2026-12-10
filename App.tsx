import { useEffect, useRef } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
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

// Exporters (jsPDF, docx) load only when a download is requested.
const downloadPdf = () => import('./utils/downloader').then((m) => m.handleDownloadPdf());
const downloadDocx = () => import('./utils/downloader').then((m) => m.handleDownloadDocx());

const MainContent = () => (
  <>
    <a href="#pdf-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
      Vai al contenuto
    </a>
    <Header />
    <main id="pdf-content">
      {/* Each direct child is one PDF block (see utils/downloader.ts). */}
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

const Downloader = ({ downloadFn }: { downloadFn: () => Promise<void> }) => {
  const navigate = useNavigate();
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    downloadFn().finally(() => navigate('/', { replace: true }));
  }, [downloadFn, navigate]);

  return (
    <>
      <div role="status" className="no-print fixed inset-x-0 bottom-4 z-30 mx-auto w-fit rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper shadow-[0_8px_24px_rgb(0_0_0/0.25)]">
        Preparo il documento…
      </div>
      <MainContent />
    </>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/" element={<MainContent />} />
        <Route path="/pdf" element={<Downloader downloadFn={downloadPdf} />} />
        <Route path="/docx" element={<Downloader downloadFn={downloadDocx} />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
