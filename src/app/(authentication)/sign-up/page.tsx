
import { Suspense } from "react";
import Link from "next/link";
import {
  CarFront,
  ArrowUpRight,
  ShieldCheck,
  Car,
  CalendarCheck,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import SignupForm from "../_components/SignupForm";
import Navbar from "@/app/(public)/_components/Navbar/Navbar";

const benefits = [
  "Access a wide fleet of verified cars",
  "Connect with trusted vehicle owners",
  "Manage your bookings in one place",
];

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ verifyEmail?: string }>;
}) {
  const { verifyEmail } = await searchParams;
  

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen overflow-hidden bg-background">
        {/* Ambient Background */}
        <div className="pointer-events-none absolute -left-40 -top-40 size-[450px] rounded-full bg-brand/10 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -right-40 size-[450px] rounded-full bg-brand/10 blur-[120px]" />

        <div className="relative mx-auto grid min-h-screen max-w-[1440px] lg:grid-cols-2">

          {/* Left: Brand Section */}
          <section className="relative hidden flex-col justify-between overflow-hidden p-12 lg:flex xl:p-16">
            {/* Decorative Background */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute right-10 top-20 size-72 rounded-full border border-brand/10" />
              <div className="absolute right-20 top-32 size-52 rounded-full border border-brand/10" />
              <div className="absolute bottom-20 left-10 size-64 rounded-full bg-brand/5 blur-3xl" />
            </div>

            {/* Brand */}
            <Link href="/" className="relative flex w-fit items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-lg shadow-brand/20">
                <CarFront size={25} strokeWidth={2.2} />
              </div>

              <div>
                <p className="text-xl font-bold tracking-tight text-foreground">
                  Drive<span className="text-brand">Flow</span>
                </p>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Car Rental Marketplace
                </p>
              </div>
            </Link>

            {/* Main Content */}
            <div className="relative my-16 max-w-xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-2 text-xs font-semibold text-brand">
                <span className="size-2 animate-pulse rounded-full bg-brand" />
                Your journey starts here
              </div>

              <h1 className="text-4xl font-bold leading-[1.2] tracking-tight text-foreground xl:text-5xl">
                The right car.
                <br />
                <span className="text-brand">Every single trip.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-8 text-muted-foreground">
                Discover, book, and manage car rentals with a modern marketplace
                built for drivers, travelers, and vehicle owners.
              </p>

              {/* Feature List */}
              <div className="mt-10 space-y-5">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <CheckCircle2 size={16} />
                    </div>

                    <span className="text-sm font-medium text-foreground/80">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Decorative Vehicle Cards */}
              <div className="mt-12 grid max-w-md grid-cols-3 gap-3">
                <div className="glass-card rounded-2xl p-4">
                  <Car className="mb-3 size-6 text-brand" />
                  <p className="text-xs font-semibold text-foreground">
                    Verified Fleet
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-4">
                  <CalendarCheck className="mb-3 size-6 text-brand" />
                  <p className="text-xs font-semibold text-foreground">
                    Live Dates
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-4">
                  <ShieldCheck className="mb-3 size-6 text-brand" />
                  <p className="text-xs font-semibold text-foreground">
                    Trusted Rentals
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="relative flex items-center justify-between border-t border-border/60 pt-6">
              <p className="text-xs text-muted-foreground">
                © 2026 DriveFlow. All rights reserved.
              </p>

              <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                Built for effortless trips
                <ArrowUpRight size={13} />
              </span>
            </div>
          </section>

          {/* Right: Signup Form */}
          <section className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-8 lg:border-l lg:border-border/50 lg:px-12">
            <div className="w-full max-w-[440px]">

              {/* Mobile Brand */}
              <div className="mb-9 flex justify-center lg:hidden">
                <Link href="/" className="flex items-center gap-2.5">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-md">
                    <CarFront size={23} />
                  </div>

                  <span className="text-xl font-bold tracking-tight text-foreground">
                    Drive<span className="text-brand">Flow</span>
                  </span>
                </Link>
              </div>

              {/* Form Card */}
              <div className="glass-card rounded-3xl p-6 shadow-xl shadow-foreground/[0.04] sm:p-9">
                <div className="mb-8">
                  <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                    <CarFront size={25} />
                  </div>

                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                    Get started today
                  </p>

                  <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Create your account
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    Join DriveFlow and get access to a smarter car rental
                    experience.
                  </p>
                </div>

                <Suspense
                  fallback={
                    <div className="flex h-64 items-center justify-center">
                      <Loader2 className="size-6 animate-spin text-brand" />
                    </div>
                  }
                >
                  <SignupForm initialVerifyEmail={verifyEmail} />
                </Suspense>
              </div>

              {/* Bottom Note */}
              <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
                By creating an account, you can explore vehicles and connect
                with the car rental marketplace.
              </p>

              <div className="mt-5 flex justify-center gap-5 text-xs text-muted-foreground">
                <Link href="/terms" className="transition-colors hover:text-brand">
                  Terms
                </Link>
                <Link href="/privacy" className="transition-colors hover:text-brand">
                  Privacy
                </Link>
                <Link href="/" className="transition-colors hover:text-brand">
                  Back to home
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
