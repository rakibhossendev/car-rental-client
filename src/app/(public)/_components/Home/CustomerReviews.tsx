"use client";

import { Star } from "lucide-react";
import { customerReviews } from "./reviews-data";
import SectionHeading from "./SectionHeading";

export default function CustomerReviews() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-page">
        <div className="flex flex-col items-center gap-2 text-center">
          <SectionHeading
            eyebrow="Driver Testimonials"
            title="Trusted by Drivers & Car Owners"
            description="Sample feedback showcasing how drivers and fleet owners use DriveFlow."
            align="center"
          />
          <span className="rounded-full border border-border bg-secondary px-3 py-1 text-[11px] font-medium text-muted-foreground">
            Sample Testimonials
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {customerReviews.map((review) => (
            <div
              key={review.name}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="size-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-border/60 pt-4">
                <div className="flex size-9 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand">
                  {review.initials}
                </div>
                <span className="text-sm font-semibold text-foreground">
                  {review.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
