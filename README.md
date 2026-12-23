# DriveFlow — Car Rental Platform

A full-stack Car Rental Platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Better Auth**, **MongoDB**, and **Stripe Checkout**. Car owners can list and manage their vehicles, customers can browse cars, check real-time date availability, book rentals, and pay online, and administrators can moderate listings, manage users, and track platform analytics.

## Key Features

- **Authentication & RBAC:** Email/password with OTP verification, Google OAuth, JWT tokens (`jose` + JWKS), and role-based dashboards (`customer`, `owner`, `admin`).
- **Car Catalog & Search:** Browse approved cars with server-side search, filtering (category, transmission, fuel type, seats, rental plan, max price), sorting, and pagination.
- **Real-Time Date Availability:** Pickup and return date validation with backend overlap detection to prevent double-bookings.
- **Stripe Checkout & Webhooks:** Secure server-side pricing, Stripe Checkout Sessions, and atomic MongoDB webhook transactions.
- **Role Dashboards & Analytics:** Dedicated Customer, Car Owner, and Admin dashboards with live overview stats and SVG visualizations.

## Technology Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Lucide React, Framer Motion, Sonner
- **Auth & Payments:** Better Auth (`@better-auth/mongo-adapter`), `@stripe/stripe-js`, Resend
- **Backend:** Express 5 + MongoDB Native Driver (`car-rental-platform-backend`)

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```
