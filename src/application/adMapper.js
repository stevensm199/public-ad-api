function baseUrlFor(request, configuredBaseUrl) {
  if (configuredBaseUrl) return configuredBaseUrl.replace(/\/$/, "");
  return `${request.protocol}://${request.get("host")}`;
}

export function toAdListDto(ad, request, configuredBaseUrl) {
  const baseUrl = baseUrlFor(request, configuredBaseUrl);
  return {
    id: ad.id,
    title: ad.title,
    description: ad.description,
    advertiser: ad.advertiser,
    imageUrl: `${baseUrl}/images/${ad.imageFile}`,
    ctaText: ad.ctaText,
  };
}

export function toAdDetailDto(ad, request, configuredBaseUrl) {
  const baseUrl = baseUrlFor(request, configuredBaseUrl);
  return {
    ...toAdListDto(ad, request, configuredBaseUrl),
    longDescription: ad.longDescription,
    url: `${baseUrl}/promos/${ad.id}.html`,
    validUntil: ad.validUntil,
  };
}
