# Equipment Rental Platform

A rental marketplace where equipment owners list their equipment and customers browse, book and pay for it online.

**Live URL:** https://assignment-9-module-55-equipment-re-ten.vercel.app

## Key Features

- Email/password and Google login (Better Auth)
- Role-based dashboards: Customer, Owner, Admin
- Equipment search, filtering and sorting
- Equipment details, favorites and booking
- Secure payment with Stripe Checkout
- Owners can add, update and delete equipment
- Admins can manage users, approve equipment and monitor rentals
- Responsive design for mobile, tablet and desktop

## User Roles

| Role | Access |
|---|---|
| Customer | My Rentals, Favorites, Profile |
| Owner | Add Equipment, My Equipment, Equipment Rentals, Profile |
| Admin | All Users, All Equipment, All Rentals, Profile |

## Tech Stack

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend:** Express.js, MongoDB
- **Authentication:** Better Auth
- **Payment:** Stripe
- **Image Upload:** imgbb

## NPM Packages

- `next`, `react`, `react-dom`
- `better-auth`
- `mongodb`
- `stripe`
- `lucide-react`

## Run Locally

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`. The backend server must also be running.

## Environment Variables

Create a `.env` file in the project root:

```env
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
MONGODB_URI=
GOOGLE_CLIENT=
GOOGLE_SECRET=
NEXT_PUBLIC_API_BASE_URL=
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
INTERNAL_API_SECRET=
NEXT_PUBLIC_API_IMGBB_URL=
```