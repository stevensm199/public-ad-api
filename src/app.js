import express from "express";
import cors from "cors";
import { BASE_URL } from "./config.js";
import { GetAds } from "./application/GetAds.js";
import { GetAdById } from "./application/GetAdById.js";
import { InMemoryAdRepository } from "./infrastructure/InMemoryAdRepository.js";
import { createAdsController } from "./controller/adsController.js";
import { createAdsRoutes } from "./controller/adsRoutes.js";
import { errorHandler } from "./controller/errorHandler.js";

const app = express();
app.set("trust proxy", true);
app.use(cors());

const adRepository = new InMemoryAdRepository();
const controller = createAdsController({
  getAds: new GetAds(adRepository),
  getAdById: new GetAdById(adRepository),
  baseUrl: BASE_URL,
});

express.static("public");
app.use(createAdsRoutes(controller));
app.use(errorHandler);
app.use(express.static("public"));

export default app;
