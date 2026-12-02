export class AdNotFoundError extends Error {
  constructor(id) {
    super(`Ad not found: ${id}`);
    this.name = "AdNotFoundError";
  }
}
