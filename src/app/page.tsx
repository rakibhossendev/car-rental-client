import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { getHomeData } from "@/lib/action/home/get-home-data";
import type { HomeData } from "../../typescript/main";

import Navbar from "./(public)/_components/Navbar/Navbar";
import Footer from "./(public)/_components/Footer/Footer";
import HeroSection from "./(public)/_components/Home/HeroSection";
import KeyFeatures from "./(public)/_components/Home/KeyFeatures";
import FeaturedCars from "./(public)/_components/Home/FeaturedCars";
import Categories from "./(public)/_components/Home/Categories";
import HowItWorks from "./(public)/_components/Home/HowItWorks";
import PlatformBenefits from "./(public)/_components/Home/PlatformBenefits";
import CustomerReviews from "./(public)/_components/Home/CustomerReviews";
import PlatformStats from "./(public)/_components/Home/PlatformStats";
import CtaSection from "./(public)/_components/Home/CtaSection";

export const dynamic = "force-dynamic";

export default async function Home() {
  let homeData: HomeData | null = null;

  try {
    homeData = await getHomeData();
  } catch (error) {
    console.error("Homepage data fetch failed:", error);
    homeData = null;
  }

  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const isLoggedIn = Boolean(session?.user);

  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        <HeroSection isLoggedIn={isLoggedIn} />
        <KeyFeatures />
        <FeaturedCars
          cars={homeData?.featuredCars ?? []}
          isLoggedIn={isLoggedIn}
        />
        <Categories />
        <HowItWorks />
        <PlatformBenefits />
        <CustomerReviews />
        <PlatformStats stats={homeData?.stats ?? null} />
        <CtaSection isLoggedIn={isLoggedIn} />
      </main>
      <Footer />
    </>
  );
}
