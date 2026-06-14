import { VendorStatus, type Vendor } from "@crave-radar/types";
import { InMemoryRepository } from "../../core/base.repository.js";
import type { CreateVendorDto } from "./dto/create-vendor.dto.js";

/**
 * Vendor persistence. Currently in-memory so the scaffold runs with zero infra;
 * swap the body of these methods for Mongoose/Redis queries without touching the
 * service that depends on it.
 */
export class VendorRepository extends InMemoryRepository<Vendor, CreateVendorDto> {
  private sequence = 0;

  async create(data: CreateVendorDto): Promise<Vendor> {
    const now = new Date().toISOString();
    const id = `v_${(++this.sequence).toString().padStart(4, "0")}`;
    const vendor: Vendor = {
      id,
      name: data.name,
      description: data.description,
      cuisines: data.cuisines,
      status: VendorStatus.Closed,
      location: data.location,
      rating: 0,
      reviewCount: 0,
      isVerified: false,
      createdAt: now,
      updatedAt: now,
    };
    this.store.set(id, vendor);
    return vendor;
  }
}
