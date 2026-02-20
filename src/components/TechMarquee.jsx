import { techStack } from '../data/portfolio';

export default function TechMarquee() {
  return (
    <div className="py-5 border-y border-white/[0.06] bg-ink-800/40 overflow-hidden marquee-container">
      <div className="flex gap-14 animate-marquee" style={{ width: 'max-content' }}>
        {[...techStack, ...techStack].map((tech, i) => (
          <div key={i} className="flex items-center gap-4 flex-shrink-0">
            <span className="text-lime text-xs opacity-50">◆</span>
            <span className="font-mono text-sm font-medium text-ink-400 whitespace-nowrap hover:text-ink-200 transition-colors">
              {tech}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
