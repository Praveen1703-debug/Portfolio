import { useInView } from 'react-intersection-observer';
import { experiences } from '../data/portfolio';

function InternshipCard({ exp, index }) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <div
      ref={ref}
      className="grid grid-cols-[56px_1fr] gap-7 pb-12 last:pb-0"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`,
      }}
    >
      <div className="flex flex-col items-center z-10">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 border relative"
          style={{
            background: exp.accent + '18',
            borderColor: exp.accent + '40',
            boxShadow: '0 0 0 4px #0C0C0E',
          }}
        >
          {exp.icon}
        </div>
      </div>

      <div className="group bg-ink-800 border border-white/[0.06] rounded-2xl p-7 md:p-8 relative overflow-hidden hover:border-white/[0.12] transition-all duration-300 hover:translate-x-1">
        <div
          className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: `linear-gradient(90deg, ${exp.accent}, transparent)` }}
        />

        <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
          <div>
            <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-tight leading-tight mb-1">
              {exp.company}
            </h3>
            <p className="text-sm font-medium" style={{ color: exp.accent }}>
              {exp.role}
            </p>
          </div>
          <span
            className="inline-flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-[0.1em] px-3 py-1.5 rounded-full border flex-shrink-0"
            style={{ background: exp.accent + '15', color: exp.accent, borderColor: exp.accent + '35' }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: exp.accent }} />
            {exp.type}
          </span>
        </div>

        <p className="text-xs font-mono text-ink-500 flex items-center gap-2 mb-6">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          {exp.period}
        </p>

        <ul className="space-y-3 mb-6">
          {exp.points.map((point, i) => (
            <li key={i} className="flex gap-3 text-ink-300 text-sm leading-relaxed">
              <span className="flex-shrink-0 text-xs mt-[3px]" style={{ color: exp.accent }}>▹</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 pt-5 border-t border-white/[0.05]">
          {exp.tags.map(tag => (
            <span key={tag} className="text-[10px] font-mono text-ink-400 bg-ink-700/60 border border-white/[0.05] px-2.5 py-1 rounded-md hover:text-ink-200 hover:border-white/10 transition-colors">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="experience" className="py-24 bg-ink-900" ref={ref}>
      <div className="section-container">
        <div
          className="mb-14"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <p className="section-label">Internships</p>
          <h2 className="font-display font-extrabold text-5xl md:text-6xl text-white tracking-tight leading-none">
            Where I've<br />
            <span className="gradient-text">interned.</span>
          </h2>
        </div>

        <div className="relative">
          <div
            className="absolute left-[27px] top-2 bottom-20 w-[2px] rounded-full"
            style={{ background: 'linear-gradient(to bottom, #CBFF47, #7B61FF, transparent)', opacity: 0.2 }}
          />
          <div>
            {experiences.map((exp, i) => (
              <InternshipCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>

        <div
          className="mt-8 flex items-center gap-3 text-ink-500 text-xs font-mono"
          style={{ opacity: inView ? 1 : 0, transition: 'opacity 0.6s ease 0.4s' }}
        >
          <span className="w-8 h-px bg-ink-700" />
          Currently pursuing BE Computer Science — open to internships & entry-level roles.
        </div>
      </div>
    </section>
  );
}
