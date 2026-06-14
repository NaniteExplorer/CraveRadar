export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Ambient radar glow */}
      <div className="pointer-events-none absolute left-1/2 top-24 -z-10 -translate-x-1/2">
        <div className="relative h-72 w-72">
          <span className="radar-ring absolute inset-0 rounded-full border border-brand-500/40" />
          <span
            className="radar-ring absolute inset-0 rounded-full border border-brand-500/40"
            style={{ animationDelay: "1s" }}
          />
          <span
            className="radar-ring absolute inset-0 rounded-full border border-brand-500/40"
            style={{ animationDelay: "2s" }}
          />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-20 pt-24 text-center md:pt-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
          Now mapping live in select cities
        </span>

        <h1 className="mx-auto mt-8 max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Find street food the moment it{" "}
          <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">
            drops
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-white/60">
          CraveRadar maps live vendors in real time — track moving stalls, catch
          two-hour ghost drops near you, and follow verified taste-makers to the
          best bite on the block.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#waitlist"
            className="w-full rounded-full bg-brand-500 px-7 py-3 text-base font-semibold text-ink-900 transition hover:bg-brand-400 sm:w-auto"
          >
            Join the waitlist
          </a>
          <a
            href="#how-it-works"
            className="w-full rounded-full border border-white/15 px-7 py-3 text-base font-semibold text-white transition hover:bg-white/5 sm:w-auto"
          >
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
