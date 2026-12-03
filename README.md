# Shuvadeep Residency — rental app frontend (Angular 19, mock data)

Frontend only. All data is hard-coded in `src/app/core/*.service.ts`. The Laravel 12 API comes later.

## Run

```bash
npm install
npx ng serve
```

Open http://localhost:4200

## Screens (no login yet; use the "Switch to owner/tenant view" links)

| Area | URL | What it has |
| --- | --- | --- |
| Public | `/`, `/apply?unit=1`, `/rules` | unit listing, application form (passport photo upload or camera, 2-month advance), house rules |
| Tenant | `/tenant`, `/tenant/rent`, `/tenant/repairs`, `/tenant/agreement` | rent card, advance + "I want to leave" notice, payment history, damage reports with timeline, agreement and rules |
| Owner | `/owner`, `/owner/units`, `/owner/applications`, `/owner/rent`, `/owner/damage`, `/owner/agreements` | dashboard + notice-to-vacate date, listed toggle, approve / reject applications, bills, damage decisions, agreement template and rules editor |

Chat between tenant and owner is intentionally not built in this phase.

## Where things live

```
src/app/core/        models + mock data services (signals)
src/app/layouts/     public, tenant and owner shells
src/app/pages/       one standalone component per screen
src/styles.scss      design tokens (CSS variables) and shared classes
```

## Swapping mock data for the Laravel API

Each service keeps its state in signals, and the screens only read those signals and call the service methods. To go live:

1. Add `provideHttpClient()` in `app.config.ts`.
2. In each service, inject `HttpClient`, load the initial data into the signal (`this.http.get<Unit[]>('/api/units').subscribe(u => this.units.set(u))`).
3. Change each mutating method (`toggleListed`, `submit`, `approve`, `markPaid`, `decide`, `giveNotice`, ...) to call the API and update the signal from the response.
4. Add JWT login and route guards for `/tenant` and `/owner` (the Laravel API will return the role).

The screens do not need to change.

## Notes

- The Inter font loads from Google Fonts in `index.html`.
- "Download PDF" uses `window.print()` for now; real PDFs come from the backend.
- Money is in INR; the advance is 2 × monthly rent.
