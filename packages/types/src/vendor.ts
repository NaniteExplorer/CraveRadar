import type { GeoPoint } from "./geo.js";

export enum VendorStatus {
  /** Stall is live and visible on the map. */
  Open = "open",
  /** Vendor exists but is not currently serving. */
  Closed = "closed",
  /** Temporary, time-boxed location (a "Ghost Drop"). */
  GhostDrop = "ghost_drop",
}

export enum CuisineType {
  StreetFood = "street_food",
  Beverages = "beverages",
  Desserts = "desserts",
  FastFood = "fast_food",
  Regional = "regional",
  Fusion = "fusion",
}

export interface Vendor {
  readonly id: string;
  name: string;
  description: string;
  cuisines: CuisineType[];
  status: VendorStatus;
  /** Last known live position, kept hot in Redis and synced to Mongo. */
  location: GeoPoint;
  avatarUrl?: string;
  coverImageUrl?: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  /** For GhostDrop status — when the temporary location expires (ISO 8601). */
  ghostDropExpiresAt?: string;
  createdAt: string;
  updatedAt: string;
}
