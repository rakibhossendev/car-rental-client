import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CarFront, MapPin } from "lucide-react";
import { env } from "@/config/env-config";
import { getJWTTokenServer } from "@/lib/jwt/getJwtTokenServer";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Car } from "../../../../../../typescript/main";

export default async function OwnerCarDetailsPage({
  params,
}: {
  params: Promise<{ carId: string }>;
}) {
  const { carId } = await params;
  const token = await getJWTTokenServer();

  const response = await fetch(`${env.NEXT_PUBLIC_API_BASE_URL}/api/owner/cars/${carId}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (!response.ok) {
    notFound();
  }

  const result = await response.json();
  const car: Car = result.data;

  if (!car) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 p-4 md:p-6 lg:p-8">
      <Link href="/dashboard/my-cars" className={buttonVariants({ variant: "ghost", className: "-ml-3" })}>
        <ArrowLeft className="mr-2 size-4" />
        Back to My Cars
      </Link>

      <Card className="border-border/70">
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div>
            <CardTitle className="text-2xl">{car.name}</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              {car.brand} {car.model} • {car.year} • {car.registrationNumber}
            </p>
          </div>
          <Badge variant="outline">{car.status}</Badge>
        </CardHeader>

        <CardContent className="space-y-6">
          {car.carImage ? (
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border bg-muted">
              <Image
                src={car.carImage}
                alt={car.name}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          ) : (
            <div className="flex h-48 items-center justify-center rounded-xl border bg-muted text-muted-foreground">
              <CarFront className="size-10" />
            </div>
          )}

          <div className="grid gap-4 text-sm sm:grid-cols-3">
            <div>
              <p className="text-xs text-muted-foreground">Category</p>
              <p className="font-medium">{car.category}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Transmission / Fuel</p>
              <p className="font-medium">{car.transmission} • {car.fuelType}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Rate</p>
              <p className="font-medium">৳{Number(car.rentalPrice).toLocaleString()} / {car.rentalType}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Seats / Doors</p>
              <p className="font-medium">{car.seats} Seats • {car.doors ?? 4} Doors</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="flex items-center gap-1 font-medium">
                <MapPin className="size-3.5" />
                {car.location}
              </p>
            </div>
          </div>

          {car.description && (
            <div>
              <p className="text-xs font-medium text-muted-foreground">Description</p>
              <p className="mt-1 whitespace-pre-line text-sm text-foreground">{car.description}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
