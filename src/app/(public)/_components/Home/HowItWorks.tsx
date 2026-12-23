"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Search, CalendarCheck, CreditCard, CarFront } from "lucide-react";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    step: "01",
    title: "Browse & Filter Cars",
    description:
      "Search by car name, brand, model, or city. Filter by category, transmission, fuel type, seats, and rental rate.",
    icon: Search,
  },
  {
    step: "02",
    title: "Select Dates & Check Availability",
    description:
      "Choose your pickup and return dates. Our backend verifies real-time date availability to prevent double-bookings.",
    icon: CalendarCheck,
  },
  {
    step: "03",
    title: "Pay Securely via Stripe",
    description:
      "Complete your reservation with Stripe Checkout. Pricing is calculated and verified server-side.",
    icon: CreditCard,
  },
  {
    step: "04",
    title: "Pick Up & Drive",
    description:
      "Track your confirmed booking in your dashboard, coordinate pickup with the car owner, and hit the road.",
    icon: CarFront,
  },
];

export default function HowItWorks() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="how-it-works" className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="How It Works"
          title="From Search to Keys in Four Steps"
          description="A streamlined booking flow built for drivers and car owners."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon className="size-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-muted-foreground">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
