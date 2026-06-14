export function SiteFooter() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-white/40 sm:flex-row">
        <p>© {2026} CraveRadar. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#features" className="transition hover:text-white">
            Features
          </a>
          <a href="#how-it-works" className="transition hover:text-white">
            How it works
          </a>
          <a href="#waitlist" className="transition hover:text-white">
            Waitlist
          </a>
        </div>
      </div>
    </footer>
  );
}
