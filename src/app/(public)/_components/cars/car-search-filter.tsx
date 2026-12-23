"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, Tag, CalendarDays, Settings2, Fuel, Users, Wallet } from "lucide-react";
import type { CarCategory, FuelType, TransmissionType } from "../../../../../typescript/main";

const CAR_CATEGORIES: CarCategory[] = [
  "Sedan",
  "SUV",
  "Hatchback",
  "Coupe",
  "Luxury",
  "Convertible",
  "Van / MPV",
  "Pickup / Truck",
  "Electric / Hybrid",
];

const TRANSMISSIONS: TransmissionType[] = ["Automatic", "Manual"];
const FUEL_TYPES: FuelType[] = ["Petrol", "Diesel", "Hybrid", "Electric", "CNG"];

const selectClass =
  "h-11 w-full rounded-xl border border-border/70 bg-background pl-10 pr-3 text-sm text-foreground outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15";

export default function CarSearchFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.delete("page");
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            defaultValue={searchParams.get("search") || ""}
            onChange={(e) => updateFilter("search", e.target.value)}
            placeholder="Search by car name, brand, model, or city..."
            className="h-12 w-full rounded-xl border border-border/70 bg-background pl-12 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/15"
          />
        </div>

        {/* Filters header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 shrink-0 text-muted-foreground" />
            <span className="text-sm font-semibold text-foreground">Filters</span>
          </div>

          {searchParams.toString() && (
            <button
              type="button"
              onClick={() => router.push("/cars")}
              className="text-xs font-medium text-brand hover:underline"
            >
              Reset all
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {/* Category */}
          <div className="relative">
            <Tag className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <select
              value={searchParams.get("category") || ""}
              onChange={(e) => updateFilter("category", e.target.value)}
              className={selectClass}
              aria-label="Filter by category"
            >
              <option value="">All Categories</option>
              {CAR_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Transmission */}
          <div className="relative">
            <Settings2 className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <select
              value={searchParams.get("transmission") || ""}
              onChange={(e) => updateFilter("transmission", e.target.value)}
              className={selectClass}
              aria-label="Filter by transmission"
            >
              <option value="">All Transmissions</option>
              {TRANSMISSIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* Fuel Type */}
          <div className="relative">
            <Fuel className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <select
              value={searchParams.get("fuelType") || ""}
              onChange={(e) => updateFilter("fuelType", e.target.value)}
              className={selectClass}
              aria-label="Filter by fuel type"
            >
              <option value="">All Fuel Types</option>
              {FUEL_TYPES.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          {/* Rental Type */}
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <select
              value={searchParams.get("rentalType") || ""}
              onChange={(e) => updateFilter("rentalType", e.target.value)}
              className={selectClass}
              aria-label="Filter by rental type"
            >
              <option value="">All Plans</option>
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>

          {/* Min Seats */}
          <div className="relative">
            <Users className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <select
              value={searchParams.get("seats") || ""}
              onChange={(e) => updateFilter("seats", e.target.value)}
              className={selectClass}
              aria-label="Filter by minimum seats"
            >
              <option value="">Any Seats</option>
              <option value="2">2+ Seats</option>
              <option value="4">4+ Seats</option>
              <option value="5">5+ Seats</option>
              <option value="7">7+ Seats</option>
            </select>
          </div>

          {/* Max Price */}
          <div className="relative">
            <Wallet className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="number"
              min={0}
              defaultValue={searchParams.get("maxPrice") || ""}
              onChange={(e) => updateFilter("maxPrice", e.target.value)}
              placeholder="Max price (BDT)"
              className="h-11 w-full rounded-xl border border-border/70 bg-background pl-10 pr-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/15"
              aria-label="Maximum price"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
