# FMR School

School site and dashboards as an **Angular** single-page application with a separate **ASP.NET Core** Web API.

## Repository layout

| Path | Description |
|------|-------------|
| `frontend/fmr-school/` | Angular app (Router, plain CSS, `HttpClient` to API) |
| `backend/FmrSchool.Api/` | REST API (JWT login, admissions, contact, school info) |

Static assets live in `frontend/fmr-school/public/`.

## Prerequisites

- [.NET SDK](https://dotnet.microsoft.com/download) (project targets .NET 10)
- [Node.js](https://nodejs.org/) LTS and npm

## Local development

**1. API** (from repo root):

```bash
npm run api
```

Default HTTP URL: `http://localhost:5196`. JWT and CORS settings are in `backend/FmrSchool.Api/appsettings.json`.

**2. Angular** (uses `proxy.conf.json` so `apiBaseUrl` is empty and `/api` is proxied):

```bash
cd frontend/fmr-school
npm install
npm start
```

App: `http://localhost:4200`.

Demo logins (role must match URL, e.g. `/login/admin`): `admin` / `admin123`, `staff` / `staff123`, `parent` / `parent123`, `student` / `student123`.

## Production notes

- Build the SPA: `npm run web:prod` (output: `frontend/fmr-school/dist/fmr-school`).
- Set `apiBaseUrl` in `frontend/fmr-school/src/environments/environment.prod.ts` to your deployed API origin (no trailing slash).
- Configure CORS: set `Cors:AllowedOrigins` in `appsettings.Production.json` (see placeholder) or environment-specific config so it includes your deployed Angular origin.

The legacy Vite/React app has been removed; this repo is Angular + API only.
