export class Ad {
  constructor({
    id,
    title,
    description,
    longDescription,
    advertiser,
    imageFile,
    ctaText,
    validUntil,
  }) {
    Object.assign(this, {
      id,
      title,
      description,
      longDescription,
      advertiser,
      imageFile,
      ctaText,
      validUntil,
    });
  }
}
