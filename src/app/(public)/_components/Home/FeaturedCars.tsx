"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CarFront } from "lucide-react";

import type { Car } from "../../../../../typescript/main";
import CarCard from "../cars/car-card";
import SectionHeading from "./SectionHeading";

type FeaturedCarsProps = {
  cars: Car[];
  isLoggedIn: boolean;
};

export default function FeaturedCars({ cars, isLoggedIn }: FeaturedCarsProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 sm:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Featured Fleet"
            title="Verified Cars Ready to Drive"
            description="Browse approved vehicles from trusted owners. Transparent daily, weekly, and monthly rates with instant booking."
          />

          <Link
            href="/cars"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground shadow-sm transition hover:border-brand/40 hover:bg-secondary/70"
          >
            View All Cars
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {cars.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cars.slice(0, 6).map((car, index) => (
              <motion.div
                key={car._id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <CarCard
                  car={car}
                  detailsHref={isLoggedIn ? `/cars/${car._id}` : `/sign-in?redirect=/cars/${car._id}`}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 p-8 text-center">
            <CarFront className="mb-3 size-10 text-muted-foreground/50" />
            <h3 className="text-base font-semibold text-foreground">
              No Featured Cars Available Yet
            </h3>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              Approved vehicles will appear here once owners list cars and administrators approve them.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
