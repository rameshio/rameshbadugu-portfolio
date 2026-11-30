import SplitText from './SplitText';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Bot, ChevronRight, Cpu, Layers, Monitor, ShieldCheck, Webhook, X, Zap } from 'lucide-react';

const GitHubIcon = ({ size = 18, className = '' }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const featuredProjects = [
  {
    id: 'igris',
    title: 'Igris AI Commander',
    subtitle: 'Personal AI Agent Orchestrator',
    badge: 'Telegram AI Agent · Kaggle / Google AI Agents Intensive',
    githubUrl: 'https://github.com/rameshio/igris-ai-commander-capstone',
    icon: <Bot size={80} className="text-blue-600" />,
    modalIcon: <Bot size={24} className="text-gray-700" />,
    overview:
      'Igris AI Commander is a Telegram-based personal AI agent that automates Gmail summaries, job scouting, and approvals from one Telegram control center, built with a focus on safe human-in-the-loop automation.',
    features: [
      {
        icon: <Bot size={18} className="text-gray-700" />,
        text: 'Built a Telegram AI agent that automates Gmail summaries, job scouting, and approvals from one Telegram control center.',
      },
      {
        icon: <ShieldCheck size={18} className="text-gray-700" />,
        text: 'Engineered a human-in-the-loop approval layer so sensitive or destructive actions require explicit confirmation before running.',
      },
      {
        icon: <Zap size={18} className="text-gray-700" />,
        text: 'Connected MCP tools, OAuth, a local LLM (Ollama), and Playwright browser automation in Node.js and TypeScript.',
      },
      {
        icon: <Webhook size={18} className="text-gray-700" />,
        text: 'Included automated tests and evals alongside clear skills, specs, and policy boundaries so agent behavior stays verifiable.',
      },
    ],
    tech: [
      'MCP',
      'Node.js',
      'TypeScript',
      'Telegram Bot API',
      'OAuth 2.0',
      'Ollama',
      'Playwright',
      'Human-in-the-Loop Approvals',
      'Tests & Evals',
      'AI Agents',
    ],
  },
  {
    id: 'ibot',
    title: 'IBot',
    subtitle: 'Multi-Agent Desktop Assistant',
    badge: 'Multi-Agent Desktop App · OpenAI Codex',
    githubUrl: 'https://github.com/rameshio/OpenIbot',
    icon: <Monitor size={76} className="text-blue-600" />,
    modalIcon: <Monitor size={24} className="text-gray-700" />,
    overview:
      'IBot is a multi-agent desktop application built with Electron, React, and Vite where each bot runs with its own dedicated agent computer, developed with OpenAI Codex.',
    features: [
      {
        icon: <Monitor size={18} className="text-gray-700" />,
        text: 'Building a multi-agent desktop app using Electron, React, and Vite for running and managing multiple AI agents from a single desktop workspace.',
      },
      {
        icon: <Cpu size={18} className="text-gray-700" />,
        text: 'Designed each bot to run with its own dedicated agent computer so tasks stay isolated and easy to supervise.',
      },
      {
        icon: <Layers size={18} className="text-gray-700" />,
        text: 'Developed with OpenAI Codex, combining modern frontend workflows with practical multi-agent orchestration.',
      },
    ],
    tech: ['Electron', 'React', 'Vite', 'OpenAI Codex', 'Multi-Agent Systems', 'Desktop App', 'AI Agents'],
  },
];

export default function Igris() {
  const [activeProject, setActiveProject] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!activeProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    const triggerButton = triggerRef.current;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      triggerButton?.focus();
    };
  }, [activeProject]);

  return (
    <section id="igris" className="py-24 relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="glass-chip inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6">
            <span className="text-xs font-semibold tracking-widest uppercase text-gray-600">Projects</span>
          </div>
          <SplitText
            text="Igris AI Commander & IBot"
            className="text-3xl md:text-5xl font-display font-bold text-gray-900 tracking-tight mb-4"
            tag="h2"
            delay={30}
          />
          <p className="text-gray-500 max-w-2xl mx-auto font-sans">
            Personal AI agent projects built with MCP tools, local LLMs, Electron, React, and human-in-the-loop workflows.
          </p>
        </div>

        <div className="space-y-8">
          {featuredProjects.map((project) => (
            <div key={project.id} className="liquid-glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
                <div className="w-full md:w-1/3 flex justify-center">
                  <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center">
                    {project.icon}
                  </div>
                </div>

                <div className="w-full md:w-2/3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2 font-sans">
                    {project.badge}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1 font-display">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-gray-500 mb-4 font-sans">
                    {project.subtitle}
                  </p>
                  <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8 font-sans">
                    {project.overview}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.slice(0, 6).map((t, idx) => (
                      <span key={idx} className="glass-chip px-3 py-1.5 rounded-lg text-xs font-medium text-gray-700">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 6 && (
                      <span className="glass-chip px-3 py-1.5 rounded-lg text-xs font-medium text-gray-500">
                        +{project.tech.length - 6} more
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-chip inline-flex items-center px-6 py-3 rounded-xl font-medium text-gray-700 hover:bg-white/80 transition-colors group"
                    >
                      <GitHubIcon size={18} className="mr-2" />
                      GitHub Project
                    </a>
                    <button
                      type="button"
                      onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        setActiveProject(project);
                      }}
                      className="inline-flex items-center px-6 py-3 rounded-xl font-medium text-white bg-blue-700 hover:bg-blue-800 transition-colors group"
                    >
                      View Details
                      <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeProject &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-gray-900/40 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="featured-project-dialog-title"
              tabIndex={-1}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-6 md:p-8 flex-grow overflow-y-auto custom-scrollbar">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center">
                      {activeProject.modalIcon}
                    </div>
                    <div>
                      <h3 id="featured-project-dialog-title" className="text-2xl font-bold text-gray-900 font-display">
                        {activeProject.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">{activeProject.subtitle}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    aria-label={`Close ${activeProject.title} details`}
                    className="p-2 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">Project Overview</h4>
                    <p className="text-gray-700 leading-relaxed text-sm">{activeProject.overview}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">
                      Key Achievements &amp; Details
                    </h4>
                    <ul className="space-y-4">
                      {activeProject.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-100">
                          <div className="mt-0.5 p-1.5 rounded-lg bg-white border border-gray-200 shrink-0">
                            {feature.icon}
                          </div>
                          <span className="leading-relaxed text-sm">{feature.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
                      Concepts &amp; Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 border border-gray-200 text-gray-700"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 md:p-6 border-t border-gray-100 bg-gray-50 flex flex-wrap gap-3">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg font-medium text-white bg-blue-700 hover:bg-blue-800 transition-colors"
                >
                  <GitHubIcon size={16} className="mr-2" />
                  Open on GitHub
                </a>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="flex-1 py-2.5 rounded-lg font-medium text-gray-900 bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
