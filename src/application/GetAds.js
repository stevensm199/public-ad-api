export class GetAds {
  constructor(adRepository) {
    this.adRepository = adRepository;
  }

  execute() {
    return this.adRepository.findAllActive();
  }
}
