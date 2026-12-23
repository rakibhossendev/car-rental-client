"use client";

import { CheckCircle2, Clock, DollarSign, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";

const benefits = [
  {
    title: "Transparent Rental Rates",
    description:
      "Clear daily, weekly, and monthly pricing with server-verified totals before you pay.",
    icon: DollarSign,
  },
  {
    title: "Verified Car Owners",
    description:
      "Every vehicle owner account and listing is moderated by platform administrators.",
    icon: Users,
  },
  {
    title: "Flexible Pickup & Return",
    description:
      "Coordinate pickup locations directly with owners and track rental status in real time.",
    icon: Clock,
  },
  {
    title: "End-to-End Accountability",
    description:
      "Full booking history, Stripe payment records, and clear rental terms on every vehicle.",
    icon: CheckCircle2,
  },
];

export default function PlatformBenefits() {
  return (
    <section id="benefits" className="border-t border-border/60 bg-card/40 py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why Choose DriveFlow"
          title="Designed for Confidence on Every Trip"
          description="Whether you are booking a weekend sedan or managing a multi-car fleet, DriveFlow keeps every step clear."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex size-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
