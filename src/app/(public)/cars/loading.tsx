import { Skeleton } from "@/components/ui/skeleton";

export default function CarsLoading() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container-page space-y-8 py-10 sm:py-14">
        <div className="flex flex-col items-center space-y-3">
          <Skeleton className="size-14 rounded-2xl" />
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-5 w-96 max-w-full" />
        </div>
        <Skeleton className="h-36 w-full rounded-2xl" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton key={idx} className="h-96 rounded-2xl" />
          ))}
        </div>
      </section>
    </main>
  );
}
