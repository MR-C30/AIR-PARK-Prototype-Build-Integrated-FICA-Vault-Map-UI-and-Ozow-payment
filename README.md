# AirPark MVP

Modern MVP for peer-to-peer parking in Johannesburg (AirPark).

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS
- Supabase (Auth + Postgres)
- Leaflet maps
- Twilio WhatsApp webhook

## Project Structure

```txt
.
├─ public/
├─ supabase/
│  └─ schema.sql
├─ src/
│  ├─ app/
│  │  ├─ api/
│  │  │  ├─ bookings/route.ts
│  │  │  ├─ listings/route.ts
│  │  │  └─ whatsapp/route.ts
│  │  ├─ auth/page.tsx
│  │  ├─ dashboard/
│  │  │  ├─ driver/page.tsx
│  │  │  └─ host/page.tsx
│  │  ├─ spots/[id]/page.tsx
│  │  ├─ globals.css
│  │  ├─ layout.tsx
│  │  └─ page.tsx
│  ├─ components/
│  │  ├─ spot-map.tsx
│  │  └─ ui/
│  │     ├─ button.tsx
│  │     ├─ card.tsx
│  │     ├─ input.tsx
│  │     └─ textarea.tsx
│  ├─ lib/
│  │  ├─ env.ts
│  │  ├─ supabase-admin.ts
│  │  ├─ supabase-client.ts
│  │  └─ utils.ts
│  ├─ middleware.ts
│  └─ types/models.ts
├─ .env.example
├─ package.json
└─ tailwind.config.ts
```

## Setup

1. Install Node.js 20+ and npm.
2. Copy `.env.example` to `.env.local` and fill values.
3. Run SQL from `supabase/schema.sql` in Supabase SQL editor.
4. Install deps and run:

```bash
npm install
npm run dev
```

## Twilio WhatsApp Setup

- In Twilio Sandbox, set inbound webhook to:
  - `https://<your-domain>/api/whatsapp`
- Supported messages:
  - `search sandton`
  - `book <spotId> <YYYY-MM-DDTHH:mm> <YYYY-MM-DDTHH:mm>`

## Notes

- Current MVP uses simple demo IDs for `host_id` and `driver_id` in flows.
- Replace with authenticated `user.id` from Supabase session in production.
