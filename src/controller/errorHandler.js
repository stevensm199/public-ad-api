import { AdNotFoundError } from "../domain/AdNotFoundError.js";

export function errorHandler(error, _request, response, _next) {
  if (error instanceof AdNotFoundError) {
    return response.status(404).json({ error: "Ad not found" });
  }
  return response.status(500).json({ error: "Internal server error" });
}
