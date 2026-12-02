import { AdRepository } from "../domain/AdRepository.js";
import { Ad } from "../domain/Ad.js";
import { adsData } from "./adsData.js";

export class InMemoryAdRepository extends AdRepository {
  constructor(data = adsData) {
    super();
    this.ads = data.map((item) => new Ad(item));
  }

  findAllActive() {
    const today = new Date().toISOString().slice(0, 10);
    return this.ads.filter((ad) => ad.validUntil >= today);
  }

  findById(id) {
    const today = new Date().toISOString().slice(0, 10);
    return (
      this.ads.find((ad) => ad.id === id && ad.validUntil >= today) ?? null
    );
  }
}
