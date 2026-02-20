export default function Footer() {
  return (
    <footer className="bg-ink-900 border-t border-white/[0.06] py-8">
      <div className="section-container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display font-extrabold text-white">PK<span className="text-lime">.</span></span>
          <span className="text-ink-600 text-xs">|</span>
          <span className="text-ink-500 text-xs font-mono">Designed & built with precision</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-ink-600 text-xs font-mono">© 2025 Praveen Kumar</span>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-lime rounded-full animate-pulse-slow" />
            <span className="text-ink-500 text-xs font-mono">Open to opportunities</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
