import { getAllRentals } from "@/lib/action/rentals/get-admin-rentals";
import type { AdminBooking, PaginationMeta } from "../../../../../typescript/main";
import AllRentalsTable from "../../_components/rentals/AdminRentalTable";

export default async function AllRentalPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = searchParams ? await searchParams : {};
  const queryParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (typeof value === "string" && value !== "") {
      queryParams.set(key, value);
    }
  });

  let rentals: AdminBooking[] = [];
  let meta: PaginationMeta | undefined;
  let hasError = false;

  try {
    const response = await getAllRentals(queryParams.toString());
    rentals = response.data || [];
    meta = response.meta;
  } catch (error) {
    console.error("All rentals page error:", error);
    hasError = true;
  }

  if (hasError) {
    return (
      <section className="mx-auto w-full min-w-0 max-w-7xl space-y-4 p-4 sm:p-6 lg:p-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            All Bookings
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor and manage all rental activities.
          </p>
        </div>

        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center">
          <p className="font-medium">Failed to load rental records.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Please refresh the page and try again.
          </p>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-7xl p-4 sm:p-6 lg:p-8">
      <AllRentalsTable rentals={rentals} meta={meta} />
    </div>
  );
}
