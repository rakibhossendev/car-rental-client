"use client";

import {
  ShieldCheck,
  CalendarDays,
  CreditCard,
  LayoutDashboard,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

const features = [
  {
    title: "Date-Conflict Protection",
    description:
      "Every booking checks overlapping pickup and return dates in MongoDB so a vehicle can never be double-booked.",
    icon: CalendarDays,
  },
  {
    title: "Admin-Verified Listings",
    description:
      "New cars and owner edits go through administrator review before appearing in the public rental catalog.",
    icon: ShieldCheck,
  },
  {
    title: "Stripe Checkout & Webhooks",
    description:
      "Bookings are confirmed only after verified Stripe webhook events inside an atomic database transaction.",
    icon: CreditCard,
  },
  {
    title: "Role-Based Dashboards",
    description:
      "Dedicated workspaces for Customers, Car Owners, and Admins with live revenue and booking analytics.",
    icon: LayoutDashboard,
  },
];

export default function KeyFeatures() {
  return (
    <section id="features" className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Platform Capabilities"
          title="Built for Reliable Car Rentals"
          description="Every workflow is engineered for transparency, security, and smooth fleet operations."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:border-brand/30"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 text-base font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
