import { Skeleton } from "@/components/ui/skeleton";

export default function OwnerCarDetailsLoading() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 p-4 md:p-6 lg:p-8">
      <Skeleton className="h-9 w-36" />
      <Skeleton className="h-[480px] w-full rounded-2xl" />
    </div>
  );
}
