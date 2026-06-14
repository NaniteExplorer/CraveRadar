const STEPS = [
  {
    step: "01",
    title: "Open the radar",
    body: "See every live stall around you on one map — what they serve, how far, and how fresh the location is.",
  },
  {
    step: "02",
    title: "Catch the drop",
    body: "Crave a cuisine and we'll ping you the second a matching vendor goes live nearby.",
  },
  {
    step: "03",
    title: "Follow the taste",
    body: "Trust verified vloggers pinned to each spot, then leave your own media review for the next person.",
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y border-white/5 bg-ink-800/40"
    >
      <div className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Three taps to the good stuff
        </h2>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {STEPS.map((item) => (
            <div key={item.step} className="relative">
              <span className="text-5xl font-bold text-brand-500/30">
                {item.step}
              </span>
              <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-white/60">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
