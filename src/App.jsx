import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Igris from './components/Igris';
import Projects from './components/Projects';

import Resume from './components/Resume';
import Contact from './components/Contact';
import BackendStatus from './components/BackendStatus';
import PortfolioAssistant from './components/PortfolioAssistant';

export default function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen text-zinc-900 flex flex-col font-sans selection:bg-blue-100">
      <div className="liquid-orb liquid-orb-one" aria-hidden="true" />
      <div className="liquid-orb liquid-orb-two" aria-hidden="true" />
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-lg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      {/* Floating Navigation Header */}
      <Navbar />

      {/* Page Content sections */}
      <main id="main-content" className="flex-grow">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Igris />
        <Projects />

        <Resume />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="liquid-glass-strong border-x-0 border-b-0 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <a href="#home" className="font-display font-bold text-lg text-black">
              Ramesh<span className="text-gray-400 font-medium">Badugu</span>
            </a>
            <p className="text-xs text-gray-500 mt-2 max-w-sm leading-relaxed font-sans">
              Full Stack Java Developer and M.S. in AI candidate building Spring Boot microservices, React frontends, Generative AI integrations, and MCP-based agent workflows.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end text-center md:text-right gap-2 font-mono text-[10px] text-gray-400">
            <span className="font-semibold text-gray-500">
              &copy; {currentYear} Ramesh Badugu. All rights reserved.
            </span>
            <BackendStatus />
            <span className="text-[9px] text-gray-400">
              Designed &amp; Built by Ramesh Badugu &bull; React, Vite, Tailwind v4
            </span>
          </div>
        </div>
      </footer>
      {/* Floating AI Assistant */}
      <PortfolioAssistant />
    </div>
  );
}
