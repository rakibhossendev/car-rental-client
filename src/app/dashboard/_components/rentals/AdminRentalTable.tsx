"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, CalendarDays } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { AdminBooking, BookingStatus, PaginationMeta } from "../../../../../typescript/main";
import { updateBookingStatus } from "@/lib/action/rentals/update-booking-status";
import PaginationBar from "@/components/ui/pagination-bar";

function getBadgeClass(status: string) {
  switch (status) {
    case "Paid":
    case "Confirmed":
    case "Completed":
    case "Active":
      return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
    case "Pending":
      return "bg-amber-500/10 text-amber-600 border-amber-500/20";
    default:
      return "bg-destructive/10 text-destructive border-destructive/20";
  }
}

export default function AdminRentalTable({
  rentals,
  meta,
}: {
  rentals: AdminBooking[];
  meta?: PaginationMeta;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchValue, setSearchValue] = useState(searchParams.get("search") || "");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const handleSearch = (value: string) => {
    setSearchValue(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value.trim()) {
      params.set("search", value.trim());
    } else {
      params.delete("search");
    }
    params.delete("page");
    router.push(`?${params.toString()}`);
  };

  const handleStatusUpdate = async (bookingId: string, bookingStatus: BookingStatus) => {
    try {
      setUpdatingId(bookingId);
      await updateBookingStatus(bookingId, bookingStatus);
      toast.success(`Booking status updated to ${bookingStatus}`);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update booking");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchValue}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search by car name, plate, or customer email..."
          className="pl-9"
        />
      </div>

      {rentals.length === 0 ? (
        <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card p-8 text-center">
          <CalendarDays className="mb-3 size-10 text-muted-foreground/50" />
          <p className="text-base font-semibold text-foreground">No Bookings Found</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Car</TableHead>
                <TableHead>Rental Period</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Booking Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rentals.map((r) => (
                <TableRow key={r._id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{r.customerInformation.name}</p>
                      <p className="text-xs text-muted-foreground">{r.customerInformation.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{r.ownerInformation.name}</p>
                      <p className="text-xs text-muted-foreground">{r.ownerInformation.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{r.carName}</p>
                      {r.registrationNumber && (
                        <p className="font-mono text-xs text-muted-foreground">{r.registrationNumber}</p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-xs">
                      {r.pickupDate} → {r.returnDate}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {r.rentalDuration} {r.rentalType}
                    </p>
                  </TableCell>
                  <TableCell className="font-semibold">
                    ৳{Number(r.totalPay).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getBadgeClass(r.paymentStatus)}>
                      {r.paymentStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <select
                      value={r.bookingStatus}
                      disabled={updatingId === r._id}
                      onChange={(e) => handleStatusUpdate(r._id, e.target.value as BookingStatus)}
                      aria-label={`Update booking status for ${r.carName}`}
                      className="h-8 rounded-lg border border-border bg-background px-2 text-xs font-medium text-foreground outline-none focus:border-brand disabled:opacity-50"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Active">Active</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <PaginationBar meta={meta} />
    </div>
  );
}
