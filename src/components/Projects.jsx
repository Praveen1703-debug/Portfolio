import { useInView } from 'react-intersection-observer';
import { projects } from '../data/portfolio';

const PROJECT_ICONS = {
  '💊': (
    <svg viewBox="0 0 48 48" fill="none" className="w-14 h-14">
      <ellipse cx="24" cy="24" rx="10" ry="18" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      <line x1="14" y1="24" x2="34" y2="24" stroke="currentColor" strokeWidth="1.5"/>
      <ellipse cx="24" cy="16" rx="10" ry="8" fill="currentColor" opacity="0.2"/>
      <circle cx="36" cy="12" r="5" fill="currentColor" opacity="0.4" stroke="currentColor" strokeWidth="1"/>
      <path d="M33 9l6 6M33 15l6-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.6"/>
    </svg>
  ),
  '🏠': (
    <svg viewBox="0 0 48 48" fill="none" className="w-14 h-14">
      <path d="M6 22L24 6L42 22V42H30V30H18V42H6V22Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M6 22L24 6L42 22" fill="currentColor" opacity="0.15"/>
      <rect x="19" y="30" width="10" height="12" rx="1" fill="currentColor" opacity="0.3"/>
      <circle cx="38" cy="10" r="5" fill="currentColor" opacity="0.4" stroke="currentColor" strokeWidth="1"/>
      <path d="M36 10h4M38 8v4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.8"/>
    </svg>
  ),
  '🤖': (
    <svg viewBox="0 0 48 48" fill="none" className="w-14 h-14">
      <rect x="10" y="16" width="28" height="22" rx="4" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="10" y="16" width="28" height="22" rx="4" fill="currentColor" opacity="0.1"/>
      <circle cx="19" cy="26" r="3" fill="currentColor" opacity="0.7"/>
      <circle cx="29" cy="26" r="3" fill="currentColor" opacity="0.7"/>
      <path d="M19 34h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M24 16V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="24" cy="9" r="2" fill="currentColor" opacity="0.6"/>
      <path d="M6 24h4M38 24h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
};

function ProjectCard({ project, index }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const colClass =
    project.size === 'large' ? 'md:col-span-7' :
    project.size === 'wide'  ? 'md:col-span-12' :
    project.size === 'half'  ? 'md:col-span-6' :
                               'md:col-span-5';

  const thumbH =
    project.size === 'large' ? 'h-72' :
    project.size === 'wide'  ? 'h-52' : 'h-60';

  return (
    <article
      ref={ref}
      className={`${colClass} col-span-12 group project-card-hover`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.6s ease ${index * 0.12}s, transform 0.6s ease ${index * 0.12}s`,
      }}
    >
      <div className="h-full rounded-2xl overflow-hidden border border-white/[0.06] bg-ink-800 hover:border-white/[0.14] transition-all duration-300">

        {/* Thumbnail */}
        <div className={`relative overflow-hidden ${thumbH} bg-gradient-to-br ${project.color}`}>
          <div className="absolute inset-0 bg-grid-dark bg-grid opacity-30" />

          {/* Floating particles */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full opacity-20"
                style={{
                  width: `${20 + i * 14}px`,
                  height: `${20 + i * 14}px`,
                  background: project.accent,
                  top: `${15 + i * 18}%`,
                  left: `${10 + i * 22}%`,
                  filter: 'blur(8px)',
                  animation: `float ${3 + i}s ease-in-out infinite`,
                  animationDelay: `${i * 0.7}s`,
                }}
              />
            ))}
          </div>

          {/* Icon */}
          <div
            className="absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:scale-110"
            style={{ color: project.accent }}
          >
            <div className="opacity-70 drop-shadow-lg">
              {PROJECT_ICONS[project.icon] ?? (
                <span className="text-6xl">{project.icon}</span>
              )}
            </div>
          </div>

          {/* Glow on hover */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: `radial-gradient(ellipse 55% 55% at 50% 50%, ${project.accent}25 0%, transparent 70%)` }}
          />

          {/* Top badges */}
          <div className="absolute top-4 left-4 flex gap-2 z-10">
            <span className="bg-ink-900/70 backdrop-blur-sm border border-white/10 text-[10px] font-mono text-ink-200 px-2.5 py-1 rounded-full tracking-wider">
              {project.year}
            </span>
            {project.featured && (
              <span
                className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full tracking-wider"
                style={{ background: project.accent + '22', color: project.accent, border: `1px solid ${project.accent}44` }}
              >
                Featured
              </span>
            )}
          </div>

          {/* Action links */}
          <div className="absolute top-4 right-4 flex gap-2 z-10 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <a href={project.links.github} data-hover className="w-8 h-8 bg-ink-900/70 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center text-ink-200 hover:text-white transition-colors">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            <a href={project.links.live} data-hover className="w-8 h-8 bg-ink-900/70 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center text-ink-200 hover:text-white transition-colors">
              <svg width="11" height="11" viewBox="0 0 16 16" fill="none"><path d="M3 13L13 3M13 3H7M13 3V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="mb-3">
            <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.12em]" style={{ color: project.accent }}>
              {project.category.replace('-', ' ')}
            </span>
          </div>

          <h3 className="font-display font-bold text-xl text-white tracking-tight mb-2 leading-tight">
            {project.title}
          </h3>
          <p className="text-sm font-medium mb-3" style={{ color: project.accent + 'CC' }}>
            {project.tagline}
          </p>
          <p className="text-ink-400 text-sm leading-relaxed mb-4 line-clamp-3">
            {project.description}
          </p>

          {/* Outcome */}
          <div className="flex items-start gap-2 mb-5 p-3 rounded-xl bg-ink-700/40 border border-white/[0.04]">
            <span className="text-xs mt-0.5 flex-shrink-0" style={{ color: project.accent }}>▹</span>
            <p className="text-xs text-ink-300 leading-relaxed">{project.outcome}</p>
          </div>

          {/* Stack */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map(tech => (
              <span key={tech} className="text-[10px] font-mono bg-ink-700/60 text-ink-400 px-2 py-0.5 rounded border border-white/[0.04]">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-ink-900">
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <p className="section-label">Selected Work</p>
            <h2 className="font-display font-extrabold text-5xl md:text-6xl text-white tracking-tight leading-none">
              Projects that
              <br />
              <span className="gradient-text">matter.</span>
            </h2>
          </div>
          <p className="text-ink-400 text-sm max-w-xs leading-relaxed">
            From IoT hardware systems to AI-powered apps — each project solves a real problem.
          </p>
        </div>

        {/* Projects grid — 3 cards: large + medium on row 1, wide on row 2 */}
        <div className="grid grid-cols-12 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
