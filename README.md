# ScanFind Ads API

A small, read-only REST API that gives the ScanFind Android app active document-related ads and their promotion pages. Ad records are kept in a JavaScript module; the API does not read data files at runtime. Images and promotion pages are static assets served by Vercel's CDN.

## Project structure

```text
api/index.js                         Vercel serverless function entry point
public/images/                      Ad images served as static assets
public/promos/                      Responsive promotion pages
src/
  application/                      GetAds, GetAdById, and DTO mapper
  controller/                       Express controller, routes, and errors
  domain/                            Ad entity, repository contract, and error
  infrastructure/                    In-memory repository and JavaScript data
  app.js                             Express app with manual dependency injection
  config.js                          BASE_URL configuration
  local.js                           Local development server
vercel.json                          Rewrites /ads requests to the function
```

The domain layer has no Express or filesystem dependency. The repository filters ads by comparing the `validUntil` date (`YYYY-MM-DD`) with today's UTC date; an ad remains active through its `validUntil` date. The application layer returns domain entities, and the mapper creates list or detail DTOs (Data Transfer Objects) and absolute URLs. If `BASE_URL` is unset, URLs use the request protocol and host. Express trusts the proxy headers so this also works behind Vercel.

## Endpoints

### `GET /ads`

Returns active ads for the Home banner. Example response (`200 OK`):

```json
[
  {
    "id": "ad-001",
    "title": "Tus documentos a color",
    "description": "20% en impresión y anillado.",
    "advertiser": "Copias Express",
    "imageUrl": "http://localhost:3000/images/ad_copies.webp",
    "ctaText": "Ver oferta"
  }
]
```

### `GET /ads/:id`

Returns the full ad, including its promotion URL and validity date. Example response (`200 OK`):

```json
{
  "id": "ad-001",
  "title": "Tus documentos a color",
  "description": "20% en impresión y anillado.",
  "advertiser": "Copias Express",
  "imageUrl": "http://localhost:3000/images/ad_copies.webp",
  "ctaText": "Ver oferta",
  "longDescription": "Lleva tus PDF desde ScanFind e imprímelos el mismo día. Válido para color y blanco y negro, tamaño carta u oficio.",
  "url": "http://localhost:3000/promos/ad-001.html",
  "validUntil": "2027-06-30"
}
```

If the id is missing or the ad is no longer active, the API returns (`404 Not Found`):

```json
{ "error": "Ad not found" }
```

Unexpected errors return (`500 Internal Server Error`):

```json
{ "error": "Internal server error" }
```

## Environment

| Variable | Required | Purpose |
| --- | --- | --- |
| `BASE_URL` | No | Public origin used to build `imageUrl` and promotion `url`, without a trailing slash (for example, `https://scanf-find.example`). When omitted, the origin is derived from each request. |

Copy `.env.example` to `.env` to set a local value. `BASE_URL` is read when the app starts.

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
cp .env.example .env
npm run dev
```

The API listens on port 3000 by default. Set `PORT` to use another port. For a non-watching start, run `npm start`.