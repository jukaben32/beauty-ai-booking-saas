# Beauty AI Booking SaaS

Local MVP for an AI-assisted appointment booking platform. It currently runs as a clinic-style demo, but the product direction is to adapt it for spas, beauty salons, nail studios, and barber shops.

## Current Scope

- Landing page
- Demo authentication and onboarding flow
- Dashboard with appointment stats
- Calendar and appointment management views
- Patient/client list
- Services catalog
- AI/widget settings screen
- Embeddable booking widget preview
- Basic API routes for booking, chat, slots, signout, and appointment updates

## Future Direction

- Rename clinic/patient language to business/client language
- Add spa/salon/barber service categories
- Connect Supabase authentication and database persistence
- Connect Resend or another email provider
- Connect a real AI provider for assistant responses
- Add payments/subscriptions when the booking flow is stable

## Run Locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy `.env.example` to `.env.local` when you are ready to connect live services.
