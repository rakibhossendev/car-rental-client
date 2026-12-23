import Link from "next/link";
import { PlusCircle, CarFront } from "lucide-react";
import { getMyCars } from "@/lib/action/cars/my-cars";
import { Button } from "@/components/ui/button";
import MyCarsTable from "../../_components/owner/MyCarsTable";

export default async function MyCarsPage({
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

  const response = await getMyCars(queryParams.toString());
  const cars = response.data || [];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
            <CarFront className="size-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">My Cars</h1>
            <p className="text-sm text-muted-foreground">
              Manage your listed vehicles, pricing, and approval status.
            </p>
          </div>
        </div>

        <Link href="/dashboard/add-car">
          <Button className="gap-2">
            <PlusCircle className="size-4" />
            Add Car
          </Button>
        </Link>
      </div>

      <MyCarsTable cars={cars} meta={response.meta} />
    </div>
  );
}
