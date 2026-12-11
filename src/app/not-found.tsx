import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export default function NotFound() {
  return (
    <>
      <SiteHeader />

      <main className="not-found-page">
        <span className="not-found-code">404</span>

        <h1>This page is taking a different path.</h1>

        <p>The page may have moved, or the address may be incorrect.</p>

        <Link href="/" className="button-primary">
          <ArrowLeft size={17} /> Back to FenoKart
        </Link>
      </main>

      <SiteFooter />
    </>
  );
}
