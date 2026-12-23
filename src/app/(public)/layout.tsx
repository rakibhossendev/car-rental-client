import type { Metadata } from "next";
import Navbar from "./_components/Navbar/Navbar";
import Footer from "./_components/Footer/Footer";

export const metadata: Metadata = {
  title: {
    default: "DriveFlow — Car Rental Platform",
    template: "%s | DriveFlow",
  },
  description:
    "Browse sedans, SUVs, luxury vehicles, and electric cars from verified owners with transparent pricing.",
};

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
