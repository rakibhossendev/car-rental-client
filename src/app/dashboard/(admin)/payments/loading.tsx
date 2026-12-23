import { Skeleton } from "@/components/ui/skeleton";

export default function AdminPaymentsLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6 lg:p-8">
      <Skeleton className="h-12 w-64" />
      <Skeleton className="h-96 w-full rounded-2xl" />
    </div>
  );
}
