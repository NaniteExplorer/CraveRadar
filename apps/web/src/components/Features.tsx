const FEATURES = [
  {
    title: "Live vendor map",
    body: "Stalls move — so does our map. Redis-backed geo indexing keeps positions fresh to the second, even at city scale.",
    icon: "📍",
  },
  {
    title: "Ghost drops",
    body: "Vendors announce a two-hour pop-up; users within 3km who crave that cuisine get pinged instantly.",
    icon: "👻",
  },
  {
    title: "Demand heatmaps",
    body: "Vendors see exactly which corner has the most hungry users searching right now, and park where the crowd is.",
    icon: "🔥",
  },
  {
    title: "Verified taste-makers",
    body: "Trusted vloggers get their clips pinned to a vendor's coordinate as localized, high-visibility social proof.",
    icon: "✅",
  },
  {
    title: "Reviews that travel",
    body: "Media-rich reviews and vlogs follow the vendor wherever they set up — reputation isn't tied to an address.",
    icon: "⭐",
  },
  {
    title: "3D dish previews",
    body: "Verified vendors upload scans of signature dishes you can spin and inspect before you walk over.",
    icon: "🍜",
  },
] as const;

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Where Uber, Zomato &amp; Instagram meet the street
        </h2>
        <p className="mt-4 text-lg text-white/60">
          Real-time location, media-rich social proof, and discovery built for
          vendors who don&apos;t stay in one place.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <article
            key={feature.title}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-brand-500/40 hover:bg-white/[0.05]"
          >
            <div className="text-3xl">{feature.icon}</div>
            <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              {feature.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
