import { Skeleton } from "@/components/ui/skeleton";

export default function AddCarLoading() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 p-4 md:p-6 lg:p-8">
      <Skeleton className="h-12 w-64" />
      <Skeleton className="h-96 w-full rounded-2xl" />
      <Skeleton className="h-64 w-full rounded-2xl" />
    </div>
  );
}
