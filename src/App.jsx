import { useState } from 'react';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
import Layout from './components/Layout';
import LoadingScreen from './components/LoadingScreen';
import FootballCursor from './components/FootballCursor';
import StadiumAtmosphere from './components/StadiumAtmosphere';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CaseStudies from './components/CaseStudies';
import Labs from './components/Labs';
import KnowledgeBase from './components/KnowledgeBase';
import PenaltyGame from './components/PenaltyGame';
import Experience from './components/Experience';
import CareerProfile from './components/CareerProfile';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isReady, setIsReady] = useState(false);

  return (
    <SmoothScrollProvider>
      <LoadingScreen onReady={() => setIsReady(true)} />
      <FootballCursor />
      <StadiumAtmosphere />
      <div
        className={`relative z-[1] transition-opacity duration-300 ${
          isReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Layout>
          <Hero ready={isReady} />
          <About />
          <Skills />
          <Projects />
          <CaseStudies />
          <Labs />
          <KnowledgeBase />
          <PenaltyGame />
          <Experience />
          <CareerProfile />
          <Contact />
          <Footer />
        </Layout>
      </div>
    </SmoothScrollProvider>
  );
}

export default App;
