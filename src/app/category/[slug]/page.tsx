import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ProductCard from "@/components/product-card";
import StoreEmptyState from "@/components/store-empty-state";

import {
  getStoreCategories,
  getStoreProducts
} from "@/lib/woocommerce";

function CategoryFallback() {
  return (
    <main className="fk-shop-page page-container">
      <div className="fk-loading-bar" />
      <div className="fk-loading-grid"><div /><div /><div /><div /></div>
    </main>
  );
}

export default function CategoryPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<CategoryFallback />}>
        {params.then(({ slug }) => (
          <CategoryContent slug={slug} />
        ))}
      </Suspense>
      <SiteFooter />
    </>
  );
}

async function CategoryContent({ slug }: { slug: string }) {
  await connection();

  const categoryResult = await getStoreCategories();

  if (!categoryResult.configured) {
    return (
      <main className="fk-shop-page page-container">
        <StoreEmptyState
          title="This collection is being prepared."
          description="Available collections will appear when our store catalogue is connected."
          showShopLink
        />
      </main>
    );
  }

  if (categoryResult.error) {
    return (
      <main className="fk-shop-page page-container">
        <StoreEmptyState
          title="We could not load this collection."
          description={categoryResult.error}
        />
      </main>
    );
  }

  const category = categoryResult.data.find(
    (item) => item.slug === slug
  );

  // Empty or unpublished categories should not be shown.
  if (!category) notFound();

  const productResult = await getStoreProducts({
    category: slug,
    perPage: 24,
    orderBy: "popularity"
  });

  return (
    <main className="fk-shop-page page-container">
      <div className="fk-breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/shop">Shop</Link>
        <span>/</span>
        <strong>{category.name}</strong>
      </div>

      <div className="fk-category-heading">
        {category.image?.src && (
          <div className="fk-category-heading-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={category.image.src}
              alt={category.image.alt || category.name}
            />
          </div>
        )}

        <div>
          <span className="fk-kicker">FENOKART COLLECTION</span>
          <h1>{category.name}</h1>
          <p>{category.description}</p>
          <span className="fk-category-count">
            {category.count} available products
          </span>
        </div>
      </div>

      {productResult.error ? (
        <StoreEmptyState
          title="We could not load these products."
          description={productResult.error}
        />
      ) : productResult.data.length > 0 ? (
        <div className="fk-product-grid">
          {productResult.data.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <StoreEmptyState
          title="No products are available in this collection right now."
          description="Explore our other available products."
          showShopLink
        />
      )}

      <Link href="/shop" className="fk-back-link">
        <ArrowLeft size={16} /> Back to all products
      </Link>
    </main>
  );
}
