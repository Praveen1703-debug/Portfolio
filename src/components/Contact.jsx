import { useInView } from 'react-intersection-observer';

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/Praveen1703-debug',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/praveen-kumar-s-199234420',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
];

const CONTACT_EMAIL = 'praveenclg17@gmail.com';

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const senderEmail = formData.get('email');
    const message = formData.get('message');
    const subject = `Portfolio message from ${name}`;
    const body = `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`;

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="py-24 bg-ink-800/20" ref={ref}>
      <div className="section-container">
        <div
          className="relative rounded-3xl overflow-hidden"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(40px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-ink-800 bg-grid-dark bg-grid" />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-violet/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-48 bg-lime/6 rounded-full blur-[80px]" />
          </div>
          <div className="absolute inset-0 border border-white/[0.06] rounded-3xl pointer-events-none" />

          <div className="relative z-10 p-10 md:p-16 lg:p-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left */}
              <div>
                <p className="section-label">Get In Touch</p>
                <h2 className="font-display font-extrabold text-5xl md:text-6xl text-white tracking-tight leading-none mb-6">
                  Let's build
                  <br />
                  <span className="gradient-text">something.</span>
                </h2>
                <p className="text-ink-300 text-base leading-relaxed mb-8 max-w-md">
                  Currently open to internship opportunities, freelance projects, and entry-level roles.
                  I'm a BE CS student with hands-on MERN stack experience. Let's build something great together.
                </p>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  data-hover
                  className="font-display font-extrabold text-3xl text-lime hover:opacity-70 transition-opacity block mb-10"
                >
                  {CONTACT_EMAIL}
                </a>

                {/* Socials */}
                <div className="flex gap-3">
                  {SOCIALS.map(({ label, href, icon }) => (
                    <a
                      key={label}
                      href={href}
                      data-hover
                      aria-label={label}
                      className="w-11 h-11 bg-ink-700/60 border border-white/[0.08] rounded-xl flex items-center justify-center text-ink-400 hover:text-white hover:border-white/20 hover:bg-ink-600/60 transition-all duration-200"
                    >
                      {icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Right — quick contact card */}
              <div className="bg-ink-900/60 backdrop-blur-sm border border-white/[0.06] rounded-2xl p-7">
                <p className="text-xs font-mono text-ink-500 uppercase tracking-[0.1em] mb-6">Quick message</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="text-xs font-mono text-ink-400 uppercase tracking-[0.08em] block mb-2">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      autoComplete="name"
                      required
                      className="w-full bg-ink-800 border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-ink-500 outline-none focus:border-lime/40 focus:ring-1 focus:ring-lime/20 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="text-xs font-mono text-ink-400 uppercase tracking-[0.08em] block mb-2">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      className="w-full bg-ink-800 border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-ink-500 outline-none focus:border-lime/40 focus:ring-1 focus:ring-lime/20 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="text-xs font-mono text-ink-400 uppercase tracking-[0.08em] block mb-2">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      placeholder="Tell me about your project..."
                      required
                      className="w-full bg-ink-800 border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-ink-500 outline-none focus:border-lime/40 focus:ring-1 focus:ring-lime/20 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    data-hover
                    className="btn-primary w-full justify-center"
                  >
                    Send message
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8h12M9 4l5 4-5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
