export enum UserRole {
  Consumer = "consumer",
  Vendor = "vendor",
  /** "Verified Taste-Maker" — pinned, high-visibility social proof. */
  VerifiedVlogger = "verified_vlogger",
  Admin = "admin",
}

export interface User {
  readonly id: string;
  handle: string;
  displayName: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  isVerified: boolean;
  /** Cuisines the user has "craved" — drives Ghost Drop notifications. */
  cravings: string[];
  createdAt: string;
  updatedAt: string;
}
