import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Intro } from './sections/Intro';
import { Projects } from './sections/Projects';
import { Services } from './sections/Services';
import { Skills } from './sections/Skills';

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">Oliver Simiyu</div>
        <nav>
          <a href="#intro">Intro</a>
          <a href="#services">Services</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <Hero />
        <Intro />
        <About />
        <Skills />
        <Experience />
        <Services />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        <span>Designed and built by Oliver.</span>
      </footer>
    </div>
  );
}

export default App;
