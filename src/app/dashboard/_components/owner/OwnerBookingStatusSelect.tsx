"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateBookingStatus } from "@/lib/action/rentals/update-booking-status";
import type { BookingStatus } from "../../../../../typescript/main";

const OWNER_ALLOWED_STATUSES: BookingStatus[] = ["Active", "Completed", "Cancelled"];

export default function OwnerBookingStatusSelect({
  bookingId,
  currentStatus,
}: {
  bookingId: string;
  currentStatus: BookingStatus;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<BookingStatus>(currentStatus);
  const [updating, setUpdating] = useState(false);

  const handleChange = async (newStatus: BookingStatus) => {
    try {
      setUpdating(true);
      await updateBookingStatus(bookingId, newStatus);
      setStatus(newStatus);
      toast.success(`Booking marked as ${newStatus}`);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update status");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <select
      value={status}
      disabled={updating}
      onChange={(e) => handleChange(e.target.value as BookingStatus)}
      aria-label="Update booking status"
      className="h-8 rounded-lg border border-border bg-background px-2 text-xs font-medium text-foreground outline-none focus:border-brand disabled:opacity-50"
    >
      {!OWNER_ALLOWED_STATUSES.includes(status) && (
        <option value={status} disabled>
          {status}
        </option>
      )}
      {OWNER_ALLOWED_STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
