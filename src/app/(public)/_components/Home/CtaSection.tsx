import Link from "next/link";
import { ArrowRight } from "lucide-react";

type CtaSectionProps = {
  isLoggedIn: boolean;
};

export default function CtaSection({ isLoggedIn }: CtaSectionProps) {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-page">
        <div className="rounded-3xl border border-border bg-card p-8 text-center shadow-sm sm:p-14">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ready to Book Your Next Ride?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Explore approved vehicles across every category or sign in to manage your bookings and fleet.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/cars"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground shadow-sm transition hover:brightness-95"
            >
              Browse Cars
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href={isLoggedIn ? "/dashboard" : "/sign-in"}
              className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition hover:bg-secondary"
            >
              {isLoggedIn ? "Open Dashboard" : "Sign In"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
