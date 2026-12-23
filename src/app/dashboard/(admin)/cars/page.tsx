import { CarFront } from "lucide-react";
import { getAllCarsForAdmin } from "@/lib/action/cars/get-cars";
import CarsTable from "../../_components/cars/CarsTable";

export default async function AdminCarsPage({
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

  const response = await getAllCarsForAdmin(queryParams.toString());
  const cars = response.data || [];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
          <CarFront className="size-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">All Cars</h1>
          <p className="text-sm text-muted-foreground">
            Moderate vehicle listings, approve or reject submissions, and manage fleet details.
          </p>
        </div>
      </div>

      <CarsTable cars={cars} meta={response.meta} />
    </div>
  );
}
