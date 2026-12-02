import { AdNotFoundError } from "../domain/AdNotFoundError.js";

export class GetAdById {
  constructor(adRepository) {
    this.adRepository = adRepository;
  }

  async execute(id) {
    const ad = await this.adRepository.findById(id);
    if (!ad) throw new AdNotFoundError(id);
    return ad;
  }
}
