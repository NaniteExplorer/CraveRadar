import type { Vendor } from "@crave-radar/types";
import type { IRepository } from "../../core/base.repository.js";
import { NotFoundException, ValidationException } from "../../core/exceptions.js";
import type { CreateVendorDto } from "./dto/create-vendor.dto.js";

/**
 * Business logic for vendors. Depends on the IRepository abstraction (injected
 * via the constructor) — not on a concrete datastore. That inversion is what
 * keeps the domain testable and storage-agnostic.
 */
export class VendorService {
  constructor(
    private readonly repository: IRepository<Vendor, CreateVendorDto>,
  ) {}

  listVendors(): Promise<Vendor[]> {
    return this.repository.findAll();
  }

  async getVendor(id: string): Promise<Vendor> {
    const vendor = await this.repository.findById(id);
    if (!vendor) {
      throw new NotFoundException(`Vendor ${id} not found`);
    }
    return vendor;
  }

  createVendor(dto: CreateVendorDto): Promise<Vendor> {
    if (!dto.name?.trim()) {
      throw new ValidationException("Vendor name is required");
    }
    if (!dto.cuisines?.length) {
      throw new ValidationException("At least one cuisine is required");
    }
    return this.repository.create(dto);
  }
}
