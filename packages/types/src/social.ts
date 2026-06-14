export interface Review {
  readonly id: string;
  vendorId: string;
  authorId: string;
  rating: number;
  body: string;
  mediaUrls: string[];
  createdAt: string;
}

export interface Vlog {
  readonly id: string;
  vendorId: string;
  authorId: string;
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  /** Pinned to the vendor's map coordinate when authored by a VerifiedVlogger. */
  isPinned: boolean;
  likeCount: number;
  createdAt: string;
}

/** Generic, paginated API envelope shared by every list endpoint. */
export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

/** Standard success/error envelope returned by the API. */
export type ApiResponse<T> =
  | { ok: true; data: T }
  | { ok: false; error: { code: string; message: string } };
