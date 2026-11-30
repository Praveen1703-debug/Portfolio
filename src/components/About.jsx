const FOCUS_AREAS = [
  {
    number: '01',
    title: 'Frontend development',
    description: 'Creating responsive interfaces with React, JavaScript, HTML, and CSS.',
  },
  {
    number: '02',
    title: 'Full-stack engineering',
    description: 'Connecting user experiences to APIs, server logic, and data.',
  },
  {
    number: '03',
    title: 'Learning by building',
    description: 'Developing practical skills through internships and hands-on projects.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 bg-[#131216]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-violet/10 blur-[120px]"
      />
      <div className="section-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="section-label">About Me</p>
            <h2
              id="about-heading"
              className="font-display font-extrabold text-5xl md:text-6xl text-white tracking-tight leading-none mb-7"
            >
              Building with
              <br />
              <span className="gradient-text">purpose.</span>
            </h2>
            <p className="text-ink-300 text-base md:text-lg leading-relaxed mb-5">
              I’m Praveen Kumar, a BE Computer Science student and developer
              interested in building useful, full-stack web applications.
            </p>
            <p className="text-ink-400 text-sm md:text-base leading-relaxed mb-8">
              Through internships and hands-on projects, I’ve explored everything
              from responsive React interfaces to backend APIs and data-driven
              applications. I enjoy turning ideas into practical products and
              continuing to grow with each project.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary" data-hover>
                Explore my work
                <span aria-hidden="true">↗</span>
              </a>
              <a href="#contact" className="btn-ghost" data-hover>
                Get in touch
              </a>
            </div>
          </div>

          <div className="bg-ink-900/80 border border-white/[0.08] rounded-2xl p-6 md:p-8">
            <p className="text-xs font-mono text-ink-500 uppercase tracking-[0.12em] mb-6">
              What I focus on
            </p>
            <div className="divide-y divide-white/[0.06]">
              {FOCUS_AREAS.map(({ number, title, description }) => (
                <div key={number} className="flex gap-5 py-5 first:pt-0 last:pb-0">
                  <span className="text-xs font-mono text-lime pt-1">{number}</span>
                  <div>
                    <h3 className="font-display font-bold text-white mb-1">{title}</h3>
                    <p className="text-sm text-ink-400 leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
