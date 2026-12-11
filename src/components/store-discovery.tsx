import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import ProductCard from "@/components/product-card";
import StoreEmptyState from "@/components/store-empty-state";

import {
  getStoreCategories,
  getStoreProducts
} from "@/lib/woocommerce";

function DiscoveryFallback() {
  return (
    <div className="fk-discovery-skeleton">
      <div className="fk-skeleton-heading" />
      <div className="fk-skeleton-grid">
        <div /><div /><div /><div />
      </div>
    </div>
  );
}

async function StoreDiscoveryContent() {
  await connection();

  const [categoryResult, featuredResult] = await Promise.all([
    getStoreCategories(),
    getStoreProducts({
      featured: true,
      perPage: 8,
      orderBy: "popularity"
    })
  ]);

  let products = featuredResult.data;

  // If no products have been marked featured,
  // show actual recently published products instead.
  if (
    featuredResult.configured &&
    !featuredResult.error &&
    products.length === 0
  ) {
    const latestResult = await getStoreProducts({
      perPage: 8,
      orderBy: "date",
      order: "desc"
    });

    products = latestResult.data;
  }

  const heroProduct = products[0] ?? null;
  const remainingProducts = heroProduct ? products.slice(1) : [];

  return (
    <>
      <section className="fk-hero page-container">
        <div className="fk-hero-copy">
          <span className="fk-kicker">THE FENOKART EVERYDAY EDIT</span>

          <h1>
            Useful things.
            <em>Better everyday living.</em>
          </h1>

          <p>
            Discover practical home and lifestyle essentials
            selected around the spaces and routines that matter.
          </p>

          <div className="fk-hero-actions">
            <Link href="/shop" className="fk-button-primary">
              Explore products <ArrowRight size={17} />
            </Link>

            <Link href="#collections" className="fk-button-secondary">
              Browse collections <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="fk-hero-visual">
          {heroProduct?.images?.[0]?.src ? (
            <Link
              href={`/product/${encodeURIComponent(heroProduct.slug)}`}
              className="fk-hero-product"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroProduct.images[0].src}
                alt={heroProduct.images[0].alt || heroProduct.name}
                fetchPriority="high"
              />
              <span>DISCOVER A FENOKART FIND</span>
              <strong>{heroProduct.name}</strong>
              <small>Explore product <ArrowUpRight size={14} /></small>
            </Link>
          ) : (
            <div className="fk-hero-editorial">
              <div className="fk-editorial-orbit" />
              <div className="fk-editorial-copy">
                <span>EVERYDAY LIVING</span>
                <strong>Make room for what matters.</strong>
                <small>Thoughtful essentials for your home.</small>
              </div>
            </div>
          )}
        </div>
      </section>

      {products.length > 0 && (
        <section className="fk-live-strip">
          <div className="page-container fk-live-strip-inner">
            <span>Live products from our store</span>
            <span>Prices from the store catalogue</span>
            <span>Availability shown from store stock</span>
          </div>
        </section>
      )}

      <section className="page-container fk-section" id="featured">
        <div className="fk-section-heading">
          <div>
            <span className="fk-kicker">DISCOVER FENOKART</span>
            <h2>Featured products</h2>
          </div>

          <Link href="/shop" className="fk-view-all">
            View all products <ArrowRight size={16} />
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="fk-product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <StoreEmptyState
            title={
              featuredResult.error
                ? "Our catalogue is temporarily unavailable."
                : "Our first products are being prepared."
            }
            description={
              featuredResult.error
                ? featuredResult.error
                : "Our collection will appear here as products become available."
            }
          />
        )}
      </section>

      <section className="page-container fk-section" id="collections">
        <div className="fk-section-heading">
          <div>
            <span className="fk-kicker">FIND WHAT YOU NEED</span>
            <h2>Shop by collection</h2>
          </div>

          <span className="fk-section-caption">
            Explore available collections
          </span>
        </div>

        {categoryResult.data.length > 0 ? (
          <div className="fk-category-grid">
            {categoryResult.data.map((category) => (
              <Link
                href={`/category/${encodeURIComponent(category.slug)}`}
                key={category.id}
                className="fk-category-card"
              >
                <div className="fk-category-image">
                  {category.image?.src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={category.image.src}
                      alt={category.image.alt || category.name}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="fk-category-image-placeholder">
                      <span>FenoKart</span>
                    </div>
                  )}
                </div>

                <div className="fk-category-card-copy">
                  <strong>{category.name}</strong>
                  <span>{category.count} available products</span>
                  <ArrowUpRight size={17} />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <StoreEmptyState
            title="Collections are being prepared."
            description="Available collections will appear here as products are published."
          />
        )}
      </section>

      <section className="fk-standard-section" id="our-standard">
        <div className="page-container fk-standard-inner">
          <div>
            <span className="fk-kicker">THE FENOKART STANDARD</span>
            <h2>Clear choices. Thoughtful shopping.</h2>
          </div>

          <p>
            We aim to make product information easy to understand,
            with clear pricing, useful details and straightforward
            shopping experiences.
          </p>
        </div>
      </section>

      <section className="fk-story-section page-container" id="our-story">
        <span className="fk-kicker">EVERYTHING YOUR HOME DESERVES</span>
        <h2>Useful products should make everyday life easier.</h2>
        <p>
          FenoKart brings together home, kitchen, lifestyle,
          spiritual and learning essentials around real everyday needs.
        </p>
        <Link href="/shop" className="fk-button-primary">
          Explore the store <ArrowRight size={17} />
        </Link>
      </section>
    </>
  );
}

export default function StoreDiscovery() {
  return (
    <Suspense fallback={<DiscoveryFallback />}>
      <StoreDiscoveryContent />
    </Suspense>
  );
}
