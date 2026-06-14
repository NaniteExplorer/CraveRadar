import express, {
  type Application,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { AppException } from "./core/exceptions.js";
import { VendorController } from "./modules/vendor/vendor.controller.js";
import { VendorRepository } from "./modules/vendor/vendor.repository.js";
import { VendorService } from "./modules/vendor/vendor.service.js";

/**
 * Composition root. This is the one place that knows how the pieces fit
 * together — it constructs concrete dependencies and injects them. Everything
 * downstream depends on abstractions.
 */
export function createApp(): Application {
  const app = express();
  app.use(express.json());

  // Health check — used by the platform/load balancer.
  app.get("/health", (_req, res) => {
    res.json({ ok: true, service: "crave-radar-api", status: "healthy" });
  });

  // --- Dependency injection: vendor module ---
  const vendorRepository = new VendorRepository();
  const vendorService = new VendorService(vendorRepository);
  const vendorController = new VendorController(vendorService);
  app.use("/vendors", vendorController.router);

  // Centralized error handler maps domain exceptions to HTTP responses.
  app.use(
    (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
      if (err instanceof AppException) {
        res
          .status(err.statusCode)
          .json({ ok: false, error: { code: err.code, message: err.message } });
        return;
      }
      console.error("[error]", err);
      res.status(500).json({
        ok: false,
        error: { code: "INTERNAL_ERROR", message: "Something went wrong" },
      });
    },
  );

  return app;
}
