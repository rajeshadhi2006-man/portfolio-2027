import { useEffect, useState } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import SkillsAndStack from './components/SkillsAndStack';
import Internships from './components/Internships';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { clearLegacyLocalMessages } from './lib/portfolioStorage';

export default function App() {
  const [introRunKey, setIntroRunKey] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  const [messageDraft, setMessageDraft] = useState('');

  useEffect(() => {
    document.title = PORTFOLIO_DATA.brand.title;
    clearLegacyLocalMessages();
  }, []);

  const handleReplayIntro = () => {
    setIntroDone(false);
    setIntroRunKey((prev) => prev + 1);
  };

  return (
    <>
      <ParticleBackground />
      {!introDone && (
        <Preloader key={introRunKey} onComplete={() => setIntroDone(true)} />
      )}

      <Navbar onReplayIntro={handleReplayIntro} />
      <main>
        <Hero introReady={introDone} introRunKey={introRunKey} />
        <Projects />
        <About />
        <SkillsAndStack />
        <Internships />
        <Certifications />
        <Contact messageDraft={messageDraft} onMessageDraftChange={setMessageDraft} />
      </main>
      <Footer />
    </>
  );
}
