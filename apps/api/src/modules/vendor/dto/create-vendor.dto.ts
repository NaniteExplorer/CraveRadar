import type { CuisineType, GeoPoint } from "@crave-radar/types";

/** Shape accepted by POST /vendors. Validated in the service layer. */
export interface CreateVendorDto {
  name: string;
  description: string;
  cuisines: CuisineType[];
  location: GeoPoint;
}
