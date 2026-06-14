export function Waitlist() {
  return (
    <section id="waitlist" className="mx-auto max-w-6xl px-6 py-24">
      <div className="overflow-hidden rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-600/20 via-ink-800 to-ink-900 p-10 text-center sm:p-16">
        <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Be first on the radar
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/60">
          Join the waitlist and we&apos;ll let you know the moment CraveRadar
          goes live in your city.
        </p>

        {/* Static form for the dummy deploy — wire up to the API later. */}
        <form
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          action="#"
        >
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-3 text-white placeholder:text-white/40 focus:border-brand-400 focus:outline-none"
            suppressHydrationWarning
          />
          <button
            type="submit"
            className="rounded-full bg-brand-500 px-7 py-3 font-semibold text-ink-900 transition hover:bg-brand-400"
            suppressHydrationWarning
          >
            Notify me
          </button>
        </form>
        <p className="mt-3 text-xs text-white/40">
          No spam. We&apos;ll only email you about launch.
        </p>
      </div>
    </section>
  );
}
