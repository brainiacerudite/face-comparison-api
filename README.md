# Node + TypeScript + Express Backend (Face++ compare endpoint)

This repository contains a minimal Node.js + TypeScript + Express backend with a single endpoint that uses the Face++ API to compare/match two images:

- The first image is provided by the frontend as a URL.
- The second image is captured in the frontend (camera) and sent as base64.

The README starts from initialization and installing packages.

## 1) Initialize project

Open your terminal in `c:/xampp/htdocs/toptech/backend` and run:

```bash
# initialize node project
npm init -y

# install runtime dependencies
npm install express axios form-data dotenv

# install dev / types
npm install -D typescript ts-node-dev @types/node @types/express @types/form-data

# create TypeScript config
npx tsc --init
```

This project includes a ready `package.json` and `tsconfig.json` so you can skip manual `tsc --init` if you prefer.

## 2) Environment variables

Create a `.env` file at the project root (don't commit it). Use the following variables (example in `.env.example`):

- FACEPP_API_KEY - your Face++ API key
- FACEPP_API_SECRET - your Face++ API secret
- FACEPP_API_HOST - optional Face++ host (defaults to https://api-us.faceplusplus.com)
- PORT - optional server port (defaults to 3000)

Example `.env` (do NOT commit real keys):

```
FACEPP_API_KEY=your_key_here
FACEPP_API_SECRET=your_secret_here
# optional override
FACEPP_API_HOST=https://api-us.faceplusplus.com
PORT=3000
```

## 3) Run in development

```bash
# install deps
npm install

# start dev server (auto-reload)
npm run dev
```

Production build:

```bash
npm run build
npm start
```

## 4) API: Compare endpoint

POST /api/face/compare

Request JSON body:

```json
{
  "image_url": "https://example.com/person.jpg",
  "image_base64": "data:image/jpeg;base64,/9j/..." // or raw base64 string
}
```

Notes:

- `image_url` is the URL of the reference image (provided by the frontend).
- `image_base64` is the camera capture from the frontend. It may include the data URI prefix (`data:image/jpeg;base64,`) — the backend will sanitize it.

Success response (example):

```json
{
  "success": true,
  "confidence": 85.34,
  "thresholds": { "1e-3": 75.0, "1e-4": 80.0 },
  "raw": {
    /* full Face++ response */
  }
}
```

On error, you'll get `{ success: false, error: "message" }` with HTTP 400/500 codes where appropriate.

## 5) Example curl request

```bash
# replace API URL, url and base64 with your values
curl -X POST http://localhost:3000/api/face/compare \
  -H "Content-Type: application/json" \
  -d '{"image_url":"https://example.com/person.jpg","image_base64":"/9j/...base64..."}'
```

## 6) Notes and next steps

- This project uses Face++ `compare` endpoint with `image_url` and `image_file` (binary from base64).
- For production, validate inputs strictly, add rate-limiting, and secure the Face++ keys.
- You may want to store comparison logs and results in a database and rate-limit API usage.
