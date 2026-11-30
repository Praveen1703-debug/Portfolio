import { useTheme } from './hooks';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { isDark, toggle } = useTheme();

  return (
    <div className={`${isDark ? 'dark' : ''} min-h-screen`}>
      <Cursor />
      <Navbar isDark={isDark} onToggleTheme={toggle} />

      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
