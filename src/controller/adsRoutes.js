import { Router } from "express";

export function createAdsRoutes(controller) {
  const router = Router();
  router.get("/ads", controller.list);
  router.get("/ads/:id", controller.detail);
  return router;
}
