import ScrollBackground from './components/ScrollBackground';
import Hero from './components/Hero';
import Nav from './components/Nav';
import About from './components/About';
import Projects from './components/Projects';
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
        <Nav />
        <Hero />
        <main id="conteudo" tabIndex={-1} className="outline-none">
        <Projects />
        <About />
        <Experience />
        <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
