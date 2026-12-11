import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ProductCard from "@/components/product-card";
import StoreEmptyState from "@/components/store-empty-state";

import {
  getStoreCategories,
  getStoreProducts
} from "@/lib/woocommerce";

type ShopParams = {
  search?: string | string[];
  category?: string | string[];
  sort?: string | string[];
  page?: string | string[];
};

function firstValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function getSort(value: string) {
  switch (value) {
    case "price-low":
      return { orderBy: "price" as const, order: "asc" as const };
    case "price-high":
      return { orderBy: "price" as const, order: "desc" as const };
    case "rating":
      return { orderBy: "rating" as const, order: "desc" as const };
    case "newest":
      return { orderBy: "date" as const, order: "desc" as const };
    default:
      return { orderBy: "popularity" as const, order: "desc" as const };
  }
}

function ShopFallback() {
  return (
    <main className="fk-shop-page page-container">
      <div className="fk-loading-bar" />
      <div className="fk-loading-grid"><div /><div /><div /><div /></div>
    </main>
  );
}

export default function ShopPage({
  searchParams
}: {
  searchParams: Promise<ShopParams>;
}) {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<ShopFallback />}>
        {searchParams.then((params) => (
          <ShopResults
            search={firstValue(params.search)}
            category={firstValue(params.category)}
            sort={firstValue(params.sort)}
            page={firstValue(params.page)}
          />
        ))}
      </Suspense>
      <SiteFooter />
    </>
  );
}

async function ShopResults({
  search,
  category,
  sort,
  page
}: {
  search: string;
  category: string;
  sort: string;
  page: string;
}) {
  await connection();

  const currentPage = Math.min(
    1000,
    Math.max(1, Number.parseInt(page, 10) || 1)
  );

  const sorting = getSort(sort);

  const [categoryResult, productResult] = await Promise.all([
    getStoreCategories(),
    getStoreProducts({
      search,
      category,
      page: currentPage,
      perPage: 12,
      ...sorting
    })
  ]);

  const buildPageUrl = (pageNumber: number) => {
    const query = new URLSearchParams();

    if (search) query.set("search", search);
    if (category) query.set("category", category);
    if (sort) query.set("sort", sort);
    query.set("page", String(pageNumber));

    return `/shop?${query.toString()}`;
  };

  return (
    <main className="fk-shop-page page-container">
      <div className="fk-breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <strong>Shop all</strong>
      </div>

      <div className="fk-shop-heading">
        <div>
          <span className="fk-kicker">EXPLORE FENOKART</span>
          <h1>Shop all products</h1>
          <p>Discover available products from our current store catalogue.</p>
        </div>
      </div>

      <form action="/shop" method="get" className="fk-shop-filters">
        <input
          type="search"
          name="search"
          placeholder="Search products..."
          defaultValue={search}
          maxLength={100}
          aria-label="Search products"
        />

        <select
          name="category"
          defaultValue={category}
          aria-label="Filter by category"
        >
          <option value="">All available collections</option>
          {categoryResult.data.map((item) => (
            <option value={item.slug} key={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <select
          name="sort"
          defaultValue={sort || "popular"}
          aria-label="Sort products"
        >
          <option value="popular">Most popular</option>
          <option value="newest">Newest</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>

        <button type="submit">Apply filters</button>
      </form>

      {productResult.error ? (
        <StoreEmptyState
          title="We could not load the catalogue."
          description={productResult.error}
        />
      ) : productResult.data.length > 0 ? (
        <>
          <div className="fk-results-heading">
            <span>Available products</span>
            <span>Page {currentPage} of {productResult.totalPages}</span>
          </div>

          <div className="fk-product-grid fk-shop-grid">
            {productResult.data.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {productResult.totalPages > 1 && (
            <div className="fk-pagination">
              {currentPage > 1 ? (
                <Link href={buildPageUrl(currentPage - 1)}>
                  <ArrowLeft size={16} /> Previous
                </Link>
              ) : <span />}

              {currentPage < productResult.totalPages ? (
                <Link href={buildPageUrl(currentPage + 1)}>
                  Next <ArrowRight size={16} />
                </Link>
              ) : <span />}
            </div>
          )}
        </>
      ) : (
        <StoreEmptyState
          title={
            !productResult.configured
              ? "Our first products are being prepared."
              : "No products match this selection."
          }
          description={
            !productResult.configured
              ? "Our available products will appear here once the store catalogue is connected."
              : "Try another search or remove some filters."
          }
          showShopLink={Boolean(search || category)}
        />
      )}
    </main>
  );
}
