"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Menu,
  Search,
  X
} from "lucide-react";

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="fk-announcement">
        Thoughtful essentials for everyday living
      </div>

      <header className="fk-header">
        <div className="fk-header-main page-container">
          <Link
            href="/"
            className="fk-brand"
            aria-label="FenoKart home"
          >
            <Image
              src="/images/fenokart-logo-horizontal.png"
              alt="FenoKart — Everything Your Home Deserves"
              width={300}
              height={58}
              priority
              className="fk-logo"
            />
          </Link>

          <form action="/shop" method="get" className="fk-search-form">
            <Search size={19} aria-hidden="true" />

            <input
              type="search"
              name="search"
              placeholder="Search products, storage, kitchen..."
              aria-label="Search products"
              maxLength={100}
            />

            <button type="submit">Search</button>
          </form>

          <div className="fk-header-actions">
            <Link href="/shop" className="fk-shop-link">
              Shop now <ArrowUpRight size={16} />
            </Link>

            <button
              type="button"
              className="fk-mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        <nav className={`fk-nav ${mobileOpen ? "fk-nav-open" : ""}`}>
          <div className="page-container fk-nav-inner">
            <Link href="/shop" onClick={() => setMobileOpen(false)}>
              Shop all
            </Link>

            <Link href="/#featured" onClick={() => setMobileOpen(false)}>
              Featured products
            </Link>

            <Link href="/#collections" onClick={() => setMobileOpen(false)}>
              Collections
            </Link>

            <Link href="/#our-standard" onClick={() => setMobileOpen(false)}>
              Our standards
            </Link>
          </div>
        </nav>
      </header>
    </>
  );
}
