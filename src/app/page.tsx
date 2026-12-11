import type { Metadata } from "next";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import StoreDiscovery from "@/components/store-discovery";

export const metadata: Metadata = {
  title: "FenoKart | Everything Your Home Deserves",
  description:
    "Explore thoughtful home, kitchen and everyday lifestyle essentials."
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <StoreDiscovery />
      </main>
      <SiteFooter />
    </>
  );
}
