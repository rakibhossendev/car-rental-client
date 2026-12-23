"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CarFront,
  CheckCircle2,
  ShieldCheck,
  CalendarDays,
  CreditCard,
} from "lucide-react";

type HeroSectionProps = {
  isLoggedIn: boolean;
};

export default function HeroSection({ isLoggedIn }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-background py-16 sm:py-24">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-3.5 py-1.5 text-xs font-semibold text-brand">
            <CarFront className="size-3.5" />
            <span>DriveFlow Car Rental Platform</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Rent the Right Car for Every Journey.
          </h1>

          <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            Discover verified sedans, SUVs, luxury vehicles, and EVs from trusted local owners. Real-time date availability, transparent pricing, and secure Stripe checkout.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/cars"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground shadow-sm transition hover:brightness-95"
            >
              Explore Cars
              <ArrowRight className="size-4" />
            </Link>

            <Link
              href={isLoggedIn ? "/dashboard" : "/sign-up"}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition hover:bg-secondary"
            >
              {isLoggedIn ? "Go to Dashboard" : "Create Free Account"}
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-brand" />
              Verified Vehicles
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-4 text-brand" />
              Zero Double-Bookings
            </span>
            <span className="flex items-center gap-1.5">
              <CreditCard className="size-4 text-brand" />
              Stripe Protected
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="relative"
        >
          <div className="rounded-3xl border border-border bg-card p-6 shadow-lg sm:p-8">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                  <CarFront className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">DriveFlow Fleet</p>
                  <p className="text-xs text-muted-foreground">Instant Date Verification</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
                Live Availability
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border/70 bg-background p-4">
                <p className="text-xs font-medium text-muted-foreground">Categories</p>
                <p className="mt-1 text-lg font-bold text-foreground">Sedan, SUV, EV</p>
                <p className="mt-1 text-xs text-muted-foreground">Automatic &amp; Manual options</p>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background p-4">
                <p className="text-xs font-medium text-muted-foreground">Flexible Plans</p>
                <p className="mt-1 text-lg font-bold text-foreground">Daily / Weekly / Monthly</p>
                <p className="mt-1 text-xs text-muted-foreground">Transparent BDT pricing</p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-brand/20 bg-brand/5 p-4">
              <ShieldCheck className="size-5 shrink-0 text-brand" />
              <p className="text-xs leading-5 text-muted-foreground">
                Every vehicle listing is reviewed by platform administrators and backed by role-based access control and Stripe checkout.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
