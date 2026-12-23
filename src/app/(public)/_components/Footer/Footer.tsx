import Link from "next/link";
import { CarFront } from "lucide-react";
import { homeCategories } from "../Home/categories-data";

const quickLinks = [
  { label: "Browse Cars", href: "/cars" },
  { label: "Platform Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Driver Benefits", href: "/#benefits" },
  { label: "Live Demo", href: "/sign-in" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card/60">
      <div className="container-page grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 sm:gap-12 sm:py-16 lg:grid-cols-4">
        <div className="space-y-4 sm:pr-6 lg:col-span-1">
          <Link href="/" className="group flex w-fit items-center gap-2.5">
            <div className="flex size-10 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-sm transition-transform duration-300 group-hover:-rotate-6">
              <CarFront size={22} strokeWidth={2.2} />
            </div>

            <span className="text-lg font-bold tracking-tight text-foreground">
              Drive<span className="text-brand">Flow</span>
            </span>
          </Link>

          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            The modern car rental and fleet booking platform. Built for everyday drivers, business travelers, and vehicle owners.
          </p>
        </div>

        <nav aria-label="Platform navigation">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Platform
          </h3>

          <ul className="mt-4 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Vehicle categories">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Vehicle Categories
          </h3>

          <ul className="mt-4 space-y-3">
            {homeCategories.map((category) => (
              <li key={category.value}>
                <Link
                  href={`/cars?category=${encodeURIComponent(category.value)}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Compliance and legal">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Compliance &amp; Trust
          </h3>

          <ul className="mt-4 space-y-3">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 text-xs text-muted-foreground/70">
              Stripe Verified Checkout • RBAC Secure
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-border/60">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted-foreground">
            © {currentYear} DriveFlow. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Car Rental &amp; Fleet Booking Platform
          </p>
        </div>
      </div>
    </footer>
  );
}
