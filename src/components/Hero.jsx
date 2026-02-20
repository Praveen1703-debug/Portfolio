import { useState, useEffect } from 'react';
import { stats } from '../data/portfolio';

const ROLES = [
  'Full Stack Developer',
  'React Developer',
  'MERN Stack Builder',
  'Node.js Developer',
  'Frontend Craftsman',
];

function AnimatedRole() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex(i => (i + 1) % ROLES.length);
        setVisible(true);
      }, 400);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className="inline-block text-lime transition-all duration-400"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(8px)',
      }}
    >
      {ROLES[index]}
    </span>
  );
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => setMounted(true), 100);
  }, []);

  const fadeClass = (delay) =>
    `transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`;

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-ink-900">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-dark bg-grid opacity-100" />

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-violet/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-lime/5 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-transparent via-transparent to-ink-900 opacity-60" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-24 right-16 w-px h-32 bg-gradient-to-b from-transparent via-lime/40 to-transparent" />
      <div className="absolute bottom-24 left-16 w-px h-32 bg-gradient-to-b from-transparent via-violet/40 to-transparent" />

      {/* Floating chips */}
      <div
        className={`absolute top-32 right-24 glass-card px-4 py-2.5 hidden xl:flex items-center gap-2.5 animate-float ${fadeClass(4)}`}
        style={{ transitionDelay: mounted ? '0.8s' : '0s' }}
      >
        <span className="w-2 h-2 bg-emerald rounded-full animate-pulse-slow" />
        <span className="text-xs font-mono text-ink-200">Available for work</span>
      </div>

      <div
        className={`absolute bottom-40 right-20 glass-card px-4 py-3 hidden xl:block ${fadeClass(4)}`}
        style={{ transitionDelay: mounted ? '1s' : '0s', animationDelay: '2s' }}
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="text-lime text-xs font-mono">98</span>
          <span className="text-ink-400 text-xs">/ 100</span>
        </div>
        <div className="text-[10px] font-mono text-ink-400 uppercase tracking-wider">Lighthouse Score</div>
        <div className="mt-2 flex gap-1">
          {[98, 96, 100, 95].map((v, i) => (
            <div key={i} className="flex-1">
              <div className="h-6 bg-ink-700 rounded-sm overflow-hidden">
                <div
                  className="bg-lime rounded-sm transition-all duration-1000"
                  style={{ height: `${v}%`, marginTop: `${100 - v}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-1 mt-1">
          {['P', 'A', 'B', 'S'].map(l => (
            <div key={l} className="flex-1 text-center text-[9px] font-mono text-ink-500">{l}</div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="section-container relative z-10 pt-24 pb-16">
        <div className="max-w-5xl">

          {/* Eyebrow */}
          <div
            className={`${fadeClass(0)} mb-8`}
            style={{ transitionDelay: mounted ? '0.1s' : '0s' }}
          >
            <span className="inline-flex items-center gap-3 bg-ink-800/80 border border-white/[0.06] px-4 py-2 rounded-full">
              <span className="w-1.5 h-1.5 bg-lime rounded-full animate-pulse-slow" />
              <span className="text-xs font-mono text-ink-300 tracking-[0.1em] uppercase">
                BE Computer Science Student · Full Stack Developer
              </span>
            </span>
          </div>

          {/* Title */}
          <h1
            className={`font-display font-extrabold tracking-tight leading-[0.95] mb-6 ${fadeClass(1)}`}
            style={{ transitionDelay: mounted ? '0.2s' : '0s' }}
          >
            <span className="block text-[clamp(44px,6.5vw,82px)] text-white">
              Hi, I'm
            </span>
            <span className="block text-[clamp(44px,6.5vw,82px)]">
              <span className="gradient-text">Praveen Kumar.</span>
            </span>
            <span className="block text-[clamp(28px,4vw,58px)] text-ink-400 mt-2">
              I'm a <AnimatedRole />
            </span>
          </h1>

          {/* Description */}
          <p
            className={`text-ink-300 text-lg leading-relaxed max-w-2xl mb-10 ${fadeClass(2)}`}
            style={{ transitionDelay: mounted ? '0.35s' : '0s' }}
          >
            I'm a BE Computer Science student passionate about building full-stack web applications.
            With hands-on internship experience and a strong foundation in the MERN stack —
            I turn ideas into clean, functional, real-world products.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap gap-4 mb-16 ${fadeClass(3)}`}
            style={{ transitionDelay: mounted ? '0.45s' : '0s' }}
          >
            <a href="#projects" className="btn-primary" data-hover>
              View my work
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#contact" className="btn-ghost" data-hover>
              Let's talk
            </a>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-6 ${fadeClass(4)}`}
            style={{ transitionDelay: mounted ? '0.55s' : '0s' }}
          >
            {stats.map(({ value, label }) => (
              <div key={label} className="group">
                <div className="font-display font-extrabold text-4xl text-white tracking-tight group-hover:text-lime transition-colors duration-300">
                  {value}
                </div>
                <div className="text-xs font-mono text-ink-400 uppercase tracking-[0.1em] mt-1">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
