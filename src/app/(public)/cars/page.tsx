import { getAllCars } from "@/lib/action/cars/get-cars";
import { CarFront } from "lucide-react";
import CarSearchFilter from "../_components/cars/car-search-filter";
import CarSort from "../_components/cars/car-sort";
import CarCard from "../_components/cars/car-card";
import PaginationBar from "@/components/ui/pagination-bar";
import type { Car } from "../../../../typescript/main";

export const metadata = {
  title: "Browse Cars",
  description: "Explore verified cars available for daily, weekly, and monthly rental.",
};

export default async function CarsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const queryParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === "string" && value !== "") {
      queryParams.set(key, value);
    }
  });

  const response = await getAllCars(queryParams.toString());
  const cars: Car[] = response.data || [];
  const meta = response.meta;

  return (
    <main className="min-h-screen bg-background">
      <section className="container-page space-y-8 py-10 sm:py-14">
        {/* Page Heading */}
        <div className="space-y-3 text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-brand/20 bg-brand/10 text-brand">
            <CarFront className="size-7" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Explore Available Cars
          </h1>

          <p className="mx-auto max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Find the right car for your next trip. Compare categories, transmissions, fuel types, and book with confidence.
          </p>
        </div>

        {/* Search & Filters */}
        <CarSearchFilter />

        {/* Sorting */}
        <CarSort />

        {/* Car Grid */}
        {cars.length > 0 ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cars.map((car) => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>

            <PaginationBar meta={meta} />
          </div>
        ) : (
          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/40 px-5 text-center">
            <CarFront className="mb-4 size-10 text-muted-foreground/50" />

            <h2 className="text-lg font-semibold text-foreground">No Cars Found</h2>

            <p className="mt-2 text-sm text-muted-foreground">
              There are currently no approved cars matching your search or filter criteria.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
