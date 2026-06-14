/**
 * Geospatial primitives. These mirror the GeoJSON shapes used by both MongoDB's
 * 2dsphere indexes and Redis GEO commands so a single coordinate format flows
 * end-to-end.
 */

/** A `[longitude, latitude]` pair — note the GeoJSON order (lng first). */
export type Coordinates = readonly [longitude: number, latitude: number];

export interface GeoPoint {
  readonly type: "Point";
  readonly coordinates: Coordinates;
}

/**
 * Value object for a location. Immutable on purpose — construct a new one rather
 * than mutating, so it is safe to share across the app and serialize over the wire.
 */
export class GeoLocation {
  readonly longitude: number;
  readonly latitude: number;

  constructor(longitude: number, latitude: number) {
    if (longitude < -180 || longitude > 180) {
      throw new RangeError(`longitude out of range: ${longitude}`);
    }
    if (latitude < -90 || latitude > 90) {
      throw new RangeError(`latitude out of range: ${latitude}`);
    }
    this.longitude = longitude;
    this.latitude = latitude;
  }

  static fromGeoJson(point: GeoPoint): GeoLocation {
    const [lng, lat] = point.coordinates;
    return new GeoLocation(lng, lat);
  }

  toGeoJson(): GeoPoint {
    return { type: "Point", coordinates: [this.longitude, this.latitude] };
  }

  /** Great-circle distance to another point, in metres (haversine). */
  distanceTo(other: GeoLocation): number {
    const R = 6_371_000;
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const dLat = toRad(other.latitude - this.latitude);
    const dLng = toRad(other.longitude - this.longitude);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(this.latitude)) *
        Math.cos(toRad(other.latitude)) *
        Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(a));
  }
}
