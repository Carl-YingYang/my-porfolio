import { MotionConfig } from 'framer-motion';
import Header from './components/Header';
import ChatWidget from './components/ChatWidget';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import ContentCreation from './sections/ContentCreation';
import Contact from './sections/Contact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-cream text-ink">
        <Header />

        <main className="flex-1">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <ContentCreation />
          <Contact />
        </main>

        <footer className="border-t border-line bg-cream-deep/50">
          <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
            <p className="text-xs text-subtle">
              Designed &amp; built by Carl Micky T. Nieva &copy; 2026
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
              React · TypeScript · Tailwind CSS
            </p>
          </div>
        </footer>

        <ChatWidget />
      </div>
    </MotionConfig>
  );
}
