# Mohur — Event Website Design Studio

A frontend-only commercial prototype for creating and managing bespoke event websites. Built with React, Vite, TypeScript, Tailwind CSS, React Router and Lucide icons.

## Run locally

```bash
pnpm install
pnpm dev
```

Production build:

```bash
pnpm build
```

## Demo access

- Homepage: `/`
- Admin: `/admin/login`
- Demo email: `admin@mohur.demo`
- Demo password: `mohur123`
- Public events use `/event/:slug` (for example, `/event/rahul-weds-priya`)
- Expanded demos: `/event/midnight-on-the-roof`, `/event/himalayan-weekend`, `/event/after-dark-live`

The demo login is intentionally client-side and is **not secure authentication**.

## Prototype data

Event records and RSVP responses are stored in browser `localStorage`. Admin login state uses `sessionStorage`. This data is local to one browser and is not shared, secure, backed up, or suitable for production. Hero, story, and closing images are stored as base64 data. Images are limited to 750 KB each, with per-gallery caps, to reduce the chance of exceeding browser storage limits. Browser quotas still vary and large collections can fail to save.

The app has nine preloaded event records across weddings, housewarming, birthday, parties, travel, and stage/live events. Existing v1 records are normalized on read with safe defaults, and the three new demos are introduced once through a lightweight local schema migration. To fully restore demo data, clear `mohur_events_v1` and `mohur_events_schema`, then refresh.

## Event media and lifecycle

- Hero images are independent from the Our Story gallery and support top, center, or bottom positioning.
- Admin previews show desktop and mobile hero crops before saving.
- Story galleries can remain a responsive grid or continuously scroll right-to-left when they contain at least four images. Speed, hover pause, and manual horizontal scrolling are configured per event.
- `prefers-reduced-motion` disables gallery autoplay.
- Lifecycle is derived from event dates: `upcoming` → `live` → `completed` → `archived`.
- A completed event can show an optional wrap-up with a closing message, highlights, final gallery, and external aftermovie link. After the archive date, the existing closed-event screen is shown.

## Architecture

- `src/data/types.ts` — API-friendly TypeScript data contracts
- `src/data/events.ts` — centralized demo content and theme configuration
- `src/lib/storage.ts` — prototype persistence service
- `src/components/event/` — reusable public event sections
- `src/pages/EventPage.tsx` — shared event renderer
- `src/pages/admin/` — dashboard, CRUD workflow and RSVP management
- `src/app/routes.tsx` — application routes

Content and visual themes are separate: an `EventRecord` selects an `EventTheme`, while all public sites use the same reusable components.

## Future ticketing boundary

RSVP is intentionally modeled only as a guest’s attendance response. It is not a ticket, booking, inventory reservation, or payment record. `EventRecord.ticketing` is a disabled extension marker so a future backend can introduce a separate ticketing domain without changing RSVP semantics.

Future server-side models should include:

- Ticket types with labels, prices, sale windows, and per-order limits
- Inventory and capacity reservations
- Booking/order records linked to customers and ticket types
- Payment attempts and explicit payment status
- Signed QR-code ticket issuance
- Attendee check-in records and audit history

No fake booking, payment, QR generation, or check-in behavior is implemented in this frontend prototype.

## Replacing localStorage with Django REST APIs

1. Keep the interfaces in `src/data/types.ts` as the initial API contract (or generate equivalent types from an OpenAPI schema).
2. Replace methods in `src/lib/storage.ts` with an asynchronous API client:
   - `GET /api/events/`
   - `GET /api/events/:slug/`
   - `POST /api/events/`
   - `PATCH /api/events/:id/`
   - `DELETE /api/events/:id/`
   - `GET/POST /api/rsvps/`
3. Update consumers to use a query layer such as route loaders or TanStack Query, handling loading and server validation states.
4. Upload images as multipart form data to server/cloud storage and store returned URLs instead of base64 data.
5. Replace the demo login guard with secure server sessions or token authentication, including role-based API permissions.
6. Enforce publishing and expiry on the API so dates cannot be bypassed from the browser.
7. Move lifecycle calculation to the API and return an authoritative lifecycle state.
8. Keep `/rsvps/` separate from future `/ticket-types/`, `/bookings/`, `/payments/`, and `/check-ins/` resources.

No backend, payment provider, email service, WhatsApp API or external authentication is included in this phase.
# akm_studio
