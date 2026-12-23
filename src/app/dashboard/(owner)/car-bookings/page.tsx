import { env } from "@/config/env-config";
import { getJWTTokenServer } from "@/lib/jwt/getJwtTokenServer";
import { CalendarDays, CarFront } from "lucide-react";
import PaginationBar from "@/components/ui/pagination-bar";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { BookingStatus, OwnerBooking, PaginationMeta } from "../../../../../typescript/main";
import OwnerBookingStatusSelect from "../../_components/owner/OwnerBookingStatusSelect";

function getStatusStyle(status: string) {
  switch (status) {
    case "Paid":
    case "Confirmed":
    case "Completed":
    case "Active":
      return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
    case "Pending":
      return "bg-amber-500/10 text-amber-600 border-amber-500/20";
    case "Failed":
    case "Cancelled":
      return "bg-destructive/10 text-destructive border-destructive/20";
    default:
      return "bg-secondary text-muted-foreground";
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default async function OwnerCarBookingsPage({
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

  const token = await getJWTTokenServer();
  const response = await fetch(
    `${env.NEXT_PUBLIC_API_BASE_URL}/api/bookings/owner-bookings?${queryParams.toString()}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    }
  );

  const result: { data?: OwnerBooking[]; meta?: PaginationMeta } = response.ok
    ? await response.json()
    : { data: [] };

  const bookings = result.data || [];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
          <CalendarDays className="size-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Car Bookings</h1>
          <p className="text-sm text-muted-foreground">
            Track customer reservations and update active or completed rental status.
          </p>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card p-8 text-center">
          <CarFront className="mb-3 size-10 text-muted-foreground/50" />
          <p className="text-base font-semibold text-foreground">No Bookings Yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Bookings for your listed cars will appear here once customers reserve them.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Car</TableHead>
                <TableHead>Rental Period</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Update Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((b) => (
                <TableRow key={b._id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{b.customerInformation.name}</p>
                      <p className="text-xs text-muted-foreground">{b.customerInformation.email}</p>
                      <p className="text-xs text-muted-foreground">{b.customerInformation.phone}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{b.carInformation.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {b.carInformation.brand} {b.carInformation.model}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm">
                      {formatDate(b.rentalDuration.pickupDate)} → {formatDate(b.rentalDuration.returnDate)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {b.rentalDuration.duration} {b.rentalDuration.rentalType}
                    </p>
                  </TableCell>
                  <TableCell className="font-semibold">
                    ৳{Number(b.bookingAmount).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusStyle(b.paymentStatus)}>
                      {b.paymentStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusStyle(b.bookingStatus)}>
                      {b.bookingStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <OwnerBookingStatusSelect
                      bookingId={b._id}
                      currentStatus={b.bookingStatus as BookingStatus}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <PaginationBar meta={result.meta} />
    </div>
  );
}
