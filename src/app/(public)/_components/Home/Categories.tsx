"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { homeCategories } from "./categories-data";
import SectionHeading from "./SectionHeading";

export default function Categories() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="border-y border-border/60 bg-card/40 py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Vehicle Categories"
          title="Choose the Perfect Vehicle Class"
          description="Filter our fleet by vehicle body style and powertrain to match your trip, passenger count, and budget."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.value}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <Link
                  href={`/cars?category=${encodeURIComponent(category.value)}`}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
                >
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-brand-foreground">
                    <Icon className="size-6" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-foreground">
                        {category.label}
                      </h3>
                      <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {category.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
