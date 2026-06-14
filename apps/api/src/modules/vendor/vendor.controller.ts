import { Router, type Request, type Response, type NextFunction } from "express";
import type { ApiResponse, Vendor } from "@crave-radar/types";
import type { VendorService } from "./vendor.service.js";

/**
 * HTTP boundary for the vendor domain. Translates requests into service calls
 * and service results into the shared ApiResponse envelope. Knows about Express;
 * the service below it does not.
 */
export class VendorController {
  readonly router: Router;

  constructor(private readonly service: VendorService) {
    this.router = Router();
    this.registerRoutes();
  }

  private registerRoutes(): void {
    this.router.get("/", this.list);
    this.router.get("/:id", this.getOne);
    this.router.post("/", this.create);
  }

  private list = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const vendors = await this.service.listVendors();
      res.json(ok(vendors));
    } catch (err) {
      next(err);
    }
  };

  private getOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id ?? "";
      const vendor = await this.service.getVendor(id);
      res.json(ok(vendor));
    } catch (err) {
      next(err);
    }
  };

  private create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const vendor = await this.service.createVendor(req.body);
      res.status(201).json(ok(vendor));
    } catch (err) {
      next(err);
    }
  };
}

function ok<T>(data: T): ApiResponse<T> {
  return { ok: true, data };
}
