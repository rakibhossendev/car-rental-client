"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PaginationMeta } from "../../../typescript/main";

interface PaginationBarProps {
  meta?: PaginationMeta;
  onPageChange?: (page: number) => void;
  className?: string;
}

export default function PaginationBar({
  meta,
  onPageChange,
  className = "",
}: PaginationBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (!meta || meta.totalPages <= 1) {
    return null;
  }

  const { page, limit, total, totalPages, hasNextPage, hasPrevPage } = meta;

  const handlePageSelect = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) return;

    if (onPageChange) {
      onPageChange(newPage);
      return;
    }

    const params = new URLSearchParams(searchParams?.toString() || "");
    params.set("page", String(newPage));
    router.push(`${pathname}?${params.toString()}`);
  };

  // Calculate visible page numbers
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const delta = 1; // Number of pages to show on each side of the current page

    const left = Math.max(2, page - delta);
    const right = Math.min(totalPages - 1, page + delta);

    pages.push(1);

    if (left > 2) {
      pages.push("...");
    }

    for (let i = left; i <= right; i++) {
      pages.push(i);
    }

    if (right < totalPages - 1) {
      pages.push("...");
    }

    if (totalPages > 1) {
      pages.push(totalPages);
    }

    return pages;
  };

  const startRecord = Math.min((page - 1) * limit + 1, total);
  const endRecord = Math.min(page * limit, total);

  return (
    <div
      className={`flex flex-col items-center justify-between gap-4 py-4 sm:flex-row ${className}`}
    >
      <p className="text-sm text-muted-foreground">
        Showing{" "}
        <span className="font-semibold text-foreground">{startRecord}</span> to{" "}
        <span className="font-semibold text-foreground">{endRecord}</span> of{" "}
        <span className="font-semibold text-foreground">{total}</span> results
      </p>

      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          onClick={() => handlePageSelect(page - 1)}
          disabled={!hasPrevPage}
          className="gap-1 px-2.5 text-xs font-medium"
        >
          <ChevronLeft className="size-4" />
          <span>Previous</span>
        </Button>

        <div className="flex items-center gap-1">
          {getPageNumbers().map((p, idx) => {
            if (p === "...") {
              return (
                <span
                  key={`ellipsis-${idx}`}
                  className="px-2 text-xs text-muted-foreground"
                >
                  ...
                </span>
              );
            }

            const pageNum = Number(p);
            const isCurrent = pageNum === page;

            return (
              <Button
                key={pageNum}
                variant={isCurrent ? "default" : "outline"}
                size="sm"
                onClick={() => handlePageSelect(pageNum)}
                className={`size-8 p-0 text-xs font-medium ${
                  isCurrent
                    ? "pointer-events-none font-bold"
                    : "hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {pageNum}
              </Button>
            );
          })}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => handlePageSelect(page + 1)}
          disabled={!hasNextPage}
          className="gap-1 px-2.5 text-xs font-medium"
        >
          <span>Next</span>
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}
