import ScrollBackground from './components/ScrollBackground';
import Hero from './components/Hero';
import Intro from './components/Intro';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SkipLink from './components/SkipLink';
import ScrollProgress from './components/ScrollProgress';
import { LanguageProvider } from './i18n/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <div className="font-heading bg-ink text-paper relative">
        <SkipLink />
        <ScrollProgress />
        <ScrollBackground />
        <Hero />
        <main id="conteudo" tabIndex={-1} className="outline-none">
        <Intro />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
