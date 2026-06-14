import { CuisineType, VendorStatus, type Vendor } from "@crave-radar/types";

/**
 * Placeholder data typed against the shared domain model. This proves the
 * monorepo wiring (web ⇄ @crave-radar/types) and will be swapped for a live
 * API call once apps/api is online.
 */
const SAMPLE_VENDORS: Vendor[] = [
  {
    id: "v_001",
    name: "Sharma Chaat Corner",
    description: "Tangy, crunchy, legendary.",
    cuisines: [CuisineType.StreetFood, CuisineType.Regional],
    status: VendorStatus.Open,
    location: { type: "Point", coordinates: [77.5946, 12.9716] },
    rating: 4.8,
    reviewCount: 312,
    isVerified: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "v_002",
    name: "Midnight Momo Cart",
    description: "Here for two hours only.",
    cuisines: [CuisineType.FastFood],
    status: VendorStatus.GhostDrop,
    location: { type: "Point", coordinates: [77.61, 12.978] },
    rating: 4.6,
    reviewCount: 88,
    isVerified: false,
    ghostDropExpiresAt: "2026-06-14T21:00:00.000Z",
    createdAt: "2026-06-14T19:00:00.000Z",
    updatedAt: "2026-06-14T19:00:00.000Z",
  },
  {
    id: "v_003",
    name: "Cold Brew Bicycle",
    description: "Caffeine, on the move.",
    cuisines: [CuisineType.Beverages],
    status: VendorStatus.Open,
    location: { type: "Point", coordinates: [77.58, 12.965] },
    rating: 4.9,
    reviewCount: 145,
    isVerified: true,
    createdAt: "2026-02-01T00:00:00.000Z",
    updatedAt: "2026-02-01T00:00:00.000Z",
  },
];

const STATUS_STYLES: Record<VendorStatus, { label: string; className: string }> =
  {
    [VendorStatus.Open]: {
      label: "Live now",
      className: "bg-emerald-500/15 text-emerald-300",
    },
    [VendorStatus.GhostDrop]: {
      label: "Ghost drop",
      className: "bg-brand-500/15 text-brand-300",
    },
    [VendorStatus.Closed]: {
      label: "Closed",
      className: "bg-white/10 text-white/50",
    },
  };

export function LiveVendorsPreview() {
  return (
    <section id="vendors" className="mx-auto max-w-6xl px-6 py-24">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Live near you
        </h2>
        <span className="text-sm text-white/40">Sample preview</span>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_VENDORS.map((vendor) => {
          const status = STATUS_STYLES[vendor.status];
          return (
            <article
              key={vendor.id}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${status.className}`}
                >
                  {status.label}
                </span>
                <span className="text-sm font-medium text-white/70">
                  ★ {vendor.rating.toFixed(1)}
                </span>
              </div>

              <h3 className="mt-4 flex items-center gap-1.5 text-lg font-semibold">
                {vendor.name}
                {vendor.isVerified && (
                  <span className="text-brand-400" title="Verified">
                    ✓
                  </span>
                )}
              </h3>
              <p className="mt-1 text-sm text-white/50">{vendor.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {vendor.cuisines.map((cuisine) => (
                  <span
                    key={cuisine}
                    className="rounded-md bg-white/5 px-2 py-1 text-xs text-white/60"
                  >
                    {cuisine.replace("_", " ")}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
