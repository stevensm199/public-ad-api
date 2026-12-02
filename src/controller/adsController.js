import { toAdDetailDto, toAdListDto } from "../application/adMapper.js";

export function createAdsController({ getAds, getAdById, baseUrl }) {
  return {
    list: async (request, response, next) => {
      try {
        const ads = await getAds.execute();
        response.json(ads.map((ad) => toAdListDto(ad, request, baseUrl)));
      } catch (error) {
        next(error);
      }
    },
    detail: async (request, response, next) => {
      try {
        const ad = await getAdById.execute(request.params.id);
        response.json(toAdDetailDto(ad, request, baseUrl));
      } catch (error) {
        next(error);
      }
    },
  };
}
