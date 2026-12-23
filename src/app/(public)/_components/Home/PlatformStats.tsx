"use client";

import type { HomeStats } from "../../../../../typescript/main";

type PlatformStatsProps = {
  stats: HomeStats | null;
};

export default function PlatformStats({ stats }: PlatformStatsProps) {
  const items = [
    { label: "Approved Cars", value: stats ? stats.totalCars : "—" },
    { label: "Verified Owners", value: stats ? stats.totalOwners : "—" },
    { label: "Registered Drivers", value: stats ? stats.totalCustomers : "—" },
    { label: "Completed Rentals", value: stats ? stats.completedRentals : "—" },
  ];

  return (
    <section className="border-y border-border/60 bg-background py-16">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <p className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">
                {typeof item.value === "number"
                  ? item.value.toLocaleString()
                  : item.value}
              </p>
              <p className="mt-2 text-sm font-medium text-muted-foreground">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
