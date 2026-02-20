import { useRef, useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { skillCategories } from '../data/portfolio';

function SkillBar({ name, level, barColor, animated, delay }) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-ink-200 font-medium group-hover:text-white transition-colors">{name}</span>
        <span className="text-xs font-mono text-ink-500">{level}%</span>
      </div>
      <div className="skill-bar-track">
        <div
          className={`skill-bar-fill bg-gradient-to-r ${barColor}`}
          style={{
            width: animated ? `${level}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

function CategoryCard({ category, animated }) {
  return (
    <div className="group relative bg-ink-800 border border-white/[0.06] rounded-2xl p-7 hover:border-white/[0.1] transition-all duration-300 hover:-translate-y-1">
      {/* Top accent line */}
      <div className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${category.barColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      {/* Icon & label */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className={`font-mono text-2xl mb-3 ${category.color}`}>
            {category.icon}
          </div>
          <h3 className="font-display font-bold text-white text-lg leading-tight">
            {category.label}
          </h3>
          <p className="text-ink-400 text-xs mt-2 leading-relaxed max-w-xs">
            {category.description}
          </p>
        </div>
        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${category.barColor} opacity-10 group-hover:opacity-20 transition-opacity flex-shrink-0`} />
      </div>

      {/* Skill bars */}
      <div className="space-y-4 mt-6">
        {category.skills.map((skill, i) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            barColor={category.barColor}
            animated={animated}
            delay={i * 120}
          />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (inView) setTimeout(() => setAnimated(true), 200);
  }, [inView]);

  return (
    <section id="skills" className="py-24 bg-ink-800/30">
      <div className="section-container" ref={ref}>
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="section-label">Technical Proficiency</p>
          <h2 className="font-display font-extrabold text-5xl md:text-6xl text-white tracking-tight leading-none mb-5">
            Skills &
            <br />
            <span className="gradient-text">Expertise.</span>
          </h2>
          <p className="text-ink-400 text-base leading-relaxed">
            Depth across the stack — from pixels to infrastructure.
            Built through shipping, failing, and iterating on real products.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.id}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(30px)',
                transition: `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s`,
              }}
            >
              <CategoryCard category={cat} animated={animated} />
            </div>
          ))}
        </div>

        {/* Bottom tools strip */}
        <div className="mt-12 bg-ink-800 border border-white/[0.06] rounded-2xl p-6">
          <p className="text-xs font-mono text-ink-500 uppercase tracking-[0.12em] mb-5">Tools & Ecosystem</p>
          <div className="flex flex-wrap gap-2">
            {[
              'VS Code', 'Figma', 'Cursor', 'Linear', 'Notion',
              'Vercel', 'Cloudflare', 'Sentry', 'Datadog', 'Storybook',
              'Playwright', 'Vitest', 'Jest', 'ESLint', 'Prettier',
              'Zod', 'Prisma', 'Drizzle', 'tRPC', 'Tanstack Query',
            ].map(tool => (
              <span
                key={tool}
                className="text-xs font-mono text-ink-400 bg-ink-700/50 border border-white/[0.04] px-3 py-1.5 rounded-md hover:text-ink-200 hover:border-white/10 transition-colors cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
