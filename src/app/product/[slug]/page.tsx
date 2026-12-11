import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  CheckCircle2,
  Package,
  ShieldCheck
} from "lucide-react";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import StoreEmptyState from "@/components/store-empty-state";

import {
  formatStorePrice,
  getStoreProducts,
  stripHtml
} from "@/lib/woocommerce";

import type { StoreProduct } from "@/lib/woocommerce";

function ProductFallback() {
  return (
    <main className="fk-shop-page page-container">
      <div className="fk-loading-bar" />
      <div className="fk-product-loading" />
    </main>
  );
}

export default function ProductPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<ProductFallback />}>
        {params.then(({ slug }) => (
          <ProductContent slug={slug} />
        ))}
      </Suspense>
      <SiteFooter />
    </>
  );
}

async function ProductContent({ slug }: { slug: string }) {
  await connection();

  const result = await getStoreProducts({
    slug,
    perPage: 1
  });

  if (!result.configured) {
    return (
      <main className="fk-shop-page page-container">
        <StoreEmptyState
          title="Product details are being prepared."
          description="Our product catalogue will be available soon."
          showShopLink
        />
      </main>
    );
  }

  if (result.error) {
    return (
      <main className="fk-shop-page page-container">
        <StoreEmptyState
          title="We could not load this product."
          description={result.error}
        />
      </main>
    );
  }

  const product: StoreProduct | undefined = result.data[0];

  if (!product) notFound();

  const price = formatStorePrice(
    product.prices?.price ?? "",
    product.prices?.currency_code ?? "INR",
    product.prices?.currency_minor_unit ?? 2,
    product.prices?.currency_symbol ?? "₹"
  );

  const regularPrice = formatStorePrice(
    product.prices?.regular_price ?? "",
    product.prices?.currency_code ?? "INR",
    product.prices?.currency_minor_unit ?? 2,
    product.prices?.currency_symbol ?? "₹"
  );

  const description = stripHtml(
    product.short_description || product.description || ""
  );

  const images = product.images ?? [];

  return (
    <main className="fk-product-page page-container">
      <div className="fk-breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/shop">Shop</Link>
        <span>/</span>
        <strong>{product.name}</strong>
      </div>

      <div className="fk-product-detail">
        <section className="fk-product-gallery">
          <div className="fk-product-main-image">
            {images[0]?.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={images[0].src}
                alt={images[0].alt || product.name}
                fetchPriority="high"
              />
            ) : (
              <div className="fk-product-image-placeholder">
                <Package size={48} />
                <span>FenoKart</span>
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="fk-product-extra-images">
              {images.slice(1).map((image) => (
                <div key={image.id} className="fk-product-extra-image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.src}
                    alt={image.alt || product.name}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="fk-product-detail-info">
          <span className="fk-kicker">
            {product.categories?.[0]?.name || "FENOKART PRODUCT"}
          </span>

          <h1>{product.name}</h1>

          {product.review_count > 0 && Number(product.average_rating) > 0 && (
            <div className="fk-detail-rating">
              <span>★</span>
              <strong>{Number(product.average_rating).toFixed(1)}</strong>
              <small>{product.review_count} reviews</small>
            </div>
          )}

          <div className="fk-detail-price">
            <strong>{price}</strong>
            {product.on_sale && regularPrice !== price && (
              <del>{regularPrice}</del>
            )}
          </div>

          <div className={`fk-detail-stock ${product.is_in_stock ? "is-available" : "is-unavailable"}`}>
            {product.is_in_stock ? (
              <><CheckCircle2 size={16} /> In stock according to store</>
            ) : (
              <>Currently out of stock</>
            )}
          </div>

          {description && (
            <p className="fk-detail-description">{description}</p>
          )}

          <div className="fk-detail-separator" />

          <div className="fk-detail-facts">
            {product.sku && (
              <div><span>SKU</span><strong>{product.sku}</strong></div>
            )}

            {product.categories?.length > 0 && (
              <div>
                <span>Collection</span>
                <strong>{product.categories.map((item) => item.name).join(", ")}</strong>
              </div>
            )}

            <div>
              <span>Availability</span>
              <strong>{product.is_in_stock ? "In stock" : "Out of stock"}</strong>
            </div>
          </div>

          <div className="fk-purchase-preview">
            <ShieldCheck size={20} />
            <div>
              <strong>Shopping checkout is being connected.</strong>
              <p>
                This development preview displays actual store information.
                Orders will be enabled after the cart, payment and fulfilment
                flows have been tested.
              </p>
            </div>
          </div>

          <Link href="/shop" className="fk-button-primary">
            Continue shopping <ArrowLeft size={16} />
          </Link>
        </section>
      </div>
    </main>
  );
}
