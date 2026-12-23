import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { headers } from "next/headers";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  Tag,
  ShieldCheck,
  UserRound,
  Phone,
  CheckCircle2,
  ImageOff,
  Settings2,
  Fuel,
  Users,
  DoorOpen,
  Gauge,
  Palette,
  Hash,
  CarFront,
} from "lucide-react";

import { getCarDetails } from "@/lib/action/cars/get-cars";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Car } from "../../../../../typescript/main";
import { auth } from "@/lib/auth";
import BookingModal from "../../_components/cars/BookingModal";
import AddFavoriteButton from "../../_components/cars/AddFavoriteButton";

interface CarDetailsPageProps {
  params: Promise<{ carId: string }>;
}

function getStatusClass(status?: string) {
  switch (status?.toLowerCase()) {
    case "approved":
      return "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950 dark:text-green-400";
    case "rejected":
      return "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-400";
    default:
      return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-400";
  }
}

export default async function CarDetailsPage({ params }: CarDetailsPageProps) {
  const { carId } = await params;
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect(`/sign-in?redirect=/cars/${carId}`);
  }

  if (session.user.role !== "customer" && session.user.role !== "admin") {
    redirect("/unauthorized");
  }

  const car = (await getCarDetails(carId).catch(() => null)) as Car | null;

  if (!car || !car.name) {
    notFound();
  }

  const allImages = [
    ...(car.carImage ? [car.carImage] : []),
    ...(Array.isArray(car.gallery) ? car.gallery : []),
  ].filter((img): img is string => typeof img === "string" && img.trim().length > 0);

  const uniqueImages = Array.from(new Set(allImages));
  const mainImage = uniqueImages[0];
  const extraImages = uniqueImages.slice(1, 5);

  const price = Number(car.rentalPrice);
  const formattedPrice = Number.isFinite(price) ? price.toLocaleString("en-BD") : "N/A";
  const owner = car.ownerInformation;

  return (
    <section className="mx-auto w-full min-w-0 max-w-7xl space-y-5 px-4 pb-28 pt-5 sm:px-6 sm:pt-6 lg:space-y-6 lg:pb-12 lg:pt-8">
      {/* Back Button */}
      <Link
        href="/cars"
        className={buttonVariants({
          variant: "ghost",
          className: "-ml-3",
        })}
      >
        <ArrowLeft className="size-4" />
        Back to Cars
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        {/* Left Content */}
        <div className="min-w-0 space-y-6 lg:col-span-2 lg:space-y-8">
          {/* Car Image */}
          <div className="space-y-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-muted sm:aspect-[16/10]">
              {mainImage ? (
                <Image
                  src={mainImage}
                  alt={car.name}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
                  <ImageOff className="size-12" />
                  <p className="text-sm">No image available</p>
                </div>
              )}

              <Badge
                variant="outline"
                className={`absolute left-3 top-3 capitalize backdrop-blur sm:left-4 sm:top-4 ${getStatusClass(
                  car.status
                )}`}
              >
                {car.status || "Pending"}
              </Badge>
            </div>

            {extraImages.length > 0 && (
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {extraImages.map((image, index) => (
                  <div
                    key={`${image}-${index}`}
                    className="relative aspect-square overflow-hidden rounded-lg border bg-muted"
                  >
                    <Image
                      src={image}
                      alt={`${car.name} ${index + 2}`}
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 16vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Title Section */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{car.category}</Badge>
              <Badge variant="outline">{car.brand}</Badge>
              <Badge variant="outline">{car.year}</Badge>
            </div>

            <h1 className="break-words text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              {car.name}
            </h1>

            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              <span>{car.location}</span>
            </div>
          </div>

          {/* Description */}
          <Card className="border-border/70 shadow-none">
            <CardHeader>
              <CardTitle className="text-lg">Description</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="whitespace-pre-line break-words text-sm leading-7 text-muted-foreground">
                {car.description || "No description provided for this vehicle."}
              </p>
            </CardContent>
          </Card>

          {/* Vehicle Specifications */}
          <Card className="border-border/70 shadow-none">
            <CardHeader>
              <CardTitle className="text-lg">Vehicle Specifications</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <InformationItem icon={<CarFront />} label="Brand & Model" value={`${car.brand} ${car.model}`} />
                <InformationItem icon={<CalendarDays />} label="Model Year" value={String(car.year)} />
                <InformationItem icon={<Tag />} label="Category" value={car.category} />
                <InformationItem icon={<Hash />} label="Registration Number" value={car.registrationNumber} />
                <InformationItem icon={<Settings2 />} label="Transmission" value={car.transmission} />
                <InformationItem icon={<Fuel />} label="Fuel Type" value={car.fuelType} />
                <InformationItem icon={<Users />} label="Seats" value={`${car.seats} Passengers`} />
                {car.doors !== undefined && (
                  <InformationItem icon={<DoorOpen />} label="Doors" value={`${car.doors} Doors`} />
                )}
                {car.mileage !== undefined && (
                  <InformationItem
                    icon={<Gauge />}
                    label="Mileage"
                    value={`${Number(car.mileage).toLocaleString()} km`}
                  />
                )}
                {car.color && <InformationItem icon={<Palette />} label="Color" value={car.color} />}
                {car.condition && (
                  <InformationItem icon={<ShieldCheck />} label="Condition" value={car.condition} />
                )}
                <InformationItem icon={<MapPin />} label="Pickup Location" value={car.location} />
              </div>
            </CardContent>
          </Card>

          {/* Rental Terms */}
          <Card className="border-border/70 shadow-none">
            <CardHeader>
              <CardTitle className="text-lg">Rental Terms &amp; Conditions</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3 text-sm text-muted-foreground">
              {(car.rentalTermsAndConditions
                ? car.rentalTermsAndConditions
                    .split("\n")
                    .map((term) => term.trim())
                    .filter((term) => term.length > 0)
                : [
                    "Valid driver's license is required at vehicle pickup.",
                    "Vehicle must be returned on the agreed return date and time.",
                    "Drivers are responsible for fuel policy and traffic compliance during the rental.",
                    "Report any incident or mechanical issue to the car owner immediately.",
                  ]
              ).map((term, index) => (
                <div key={`${term}-${index}`} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand" />
                  <p>{term}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <aside className="min-w-0 space-y-5">
          <Card className="border-border/70 shadow-sm lg:sticky lg:top-6">
            <CardContent className="space-y-5 pt-6">
              <div>
                <p className="text-sm text-muted-foreground">Rental Rate</p>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-3xl font-bold tracking-tight">৳{formattedPrice}</span>
                  <span className="text-sm text-muted-foreground">/ {car.rentalType}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-lg bg-muted/60 p-3">
                <span className="text-sm text-muted-foreground">Date Availability</span>
                <Badge variant="secondary">Checked on Booking</Badge>
              </div>

              {session.user.role === "customer" ? (
                <div className="space-y-3">
                  <BookingModal
                    carId={car._id}
                    carName={car.name}
                    rentalPrice={car.rentalPrice}
                    rentalType={car.rentalType}
                    trigger={
                      <Button className="w-full" size="lg">
                        Book This Car
                      </Button>
                    }
                  />
                  <AddFavoriteButton carId={car._id} />
                </div>
              ) : (
                <p className="rounded-lg border border-border bg-secondary/40 p-3 text-center text-xs text-muted-foreground">
                  Sign in with a customer account to book this vehicle or save it to favorites.
                </p>
              )}

              <p className="text-center text-xs leading-5 text-muted-foreground">
                Pickup and return dates are verified in real time against confirmed bookings.
              </p>
            </CardContent>
          </Card>

          {/* Owner Information */}
          <Card className="border-border/70 shadow-none">
            <CardHeader>
              <CardTitle className="text-lg">Car Owner</CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary">
                  <UserRound className="size-6 text-muted-foreground" />
                </div>

                <div className="min-w-0">
                  <p className="truncate font-semibold">{owner?.name || "Car Owner"}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {owner?.email || car.ownerEmail || "No email available"}
                  </p>
                </div>
              </div>

              {(owner?.phone || owner?.address) && (
                <div className="space-y-3 border-t pt-4 text-sm">
                  {owner?.phone && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="size-4 shrink-0" />
                      <span className="break-all">{owner.phone}</span>
                    </div>
                  )}

                  {owner?.address && (
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <MapPin className="mt-0.5 size-4 shrink-0" />
                      <span className="break-words">{owner.address}</span>
                    </div>
                  )}
                </div>
              )}

              {owner?.email || car.ownerEmail ? (
                <a
                  href={`mailto:${owner?.email || car.ownerEmail}?subject=Car%20Rental%20Inquiry:%20${encodeURIComponent(
                    car.name
                  )}`}
                  className={buttonVariants({ variant: "outline", className: "w-full" })}
                >
                  Contact Owner
                </a>
              ) : owner?.phone ? (
                <a
                  href={`tel:${owner.phone}`}
                  className={buttonVariants({ variant: "outline", className: "w-full" })}
                >
                  Contact Owner
                </a>
              ) : (
                <Button variant="outline" disabled className="w-full">
                  Contact Owner Unavailable
                </Button>
              )}
            </CardContent>
          </Card>
        </aside>
      </div>

      {/* Mobile bottom bar */}
      {session.user.role === "customer" && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 p-3 backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-1 sm:px-3">
            <div className="min-w-0">
              <p className="truncate text-lg font-bold leading-tight">
                ৳{formattedPrice}
                <span className="ml-1 text-xs font-normal text-muted-foreground">
                  / {car.rentalType}
                </span>
              </p>
              <p className="text-xs text-muted-foreground">{car.transmission} • {car.seats} seats</p>
            </div>

            <BookingModal
              carId={car._id}
              carName={car.name}
              rentalPrice={car.rentalPrice}
              rentalType={car.rentalType}
              trigger={
                <Button size="lg" className="shrink-0">
                  Book Now
                </Button>
              }
            />
          </div>
        </div>
      )}
    </section>
  );
}

function InformationItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground [&_svg]:size-4">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="mt-1 break-words text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}
