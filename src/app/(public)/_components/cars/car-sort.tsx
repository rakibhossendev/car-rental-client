"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpDown } from "lucide-react";

export default function CarSort() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSort = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }
    params.delete("page");
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex items-center justify-end gap-2">
      <ArrowUpDown className="size-4 text-muted-foreground" />
      <select
        value={searchParams.get("sort") || "recent"}
        onChange={(e) => handleSort(e.target.value)}
        aria-label="Sort cars"
        className="h-10 rounded-xl border border-border bg-card px-3 text-sm font-medium text-foreground outline-none focus:border-brand"
      >
        <option value="recent">Recently Added</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  );
}
