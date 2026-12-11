import Link from "next/link";
import {
  ArrowUpRight,
  Package
} from "lucide-react";

import {
  formatStorePrice,
  type StoreProduct
} from "@/lib/woocommerce";

type Props = {
  product: StoreProduct;
};

export default function ProductCard({ product }: Props) {
  const image = product.images?.[0];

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

  const rating = Number(product.average_rating);
  const hasRating =
    Number.isFinite(rating) &&
    rating > 0 &&
    product.review_count > 0;

  return (
    <article className="fk-product-card">
      <Link
        href={`/product/${encodeURIComponent(product.slug)}`}
        className="fk-product-image-link"
        aria-label={`View ${product.name}`}
      >
        <div className="fk-product-image">
          {image?.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image.src}
              alt={image.alt || product.name}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="fk-product-image-placeholder">
              <Package size={35} />
              <span>FenoKart</span>
            </div>
          )}

          {product.on_sale && (
            <span className="fk-product-sale">Sale</span>
          )}

          {!product.is_in_stock && (
            <span className="fk-product-stock">
              Out of stock
            </span>
          )}
        </div>
      </Link>

      <div className="fk-product-information">
        {product.categories?.[0] && (
          <span className="fk-product-category">
            {product.categories[0].name}
          </span>
        )}

        <Link
          href={`/product/${encodeURIComponent(product.slug)}`}
          className="fk-product-title-link"
        >
          <h3>{product.name}</h3>
        </Link>

        {hasRating && (
          <div className="fk-product-rating">
            <span>★</span>
            <strong>{rating.toFixed(1)}</strong>
            <small>({product.review_count} reviews)</small>
          </div>
        )}

        <div className="fk-product-price-row">
          <strong>{price}</strong>

          {product.on_sale && regularPrice !== price && (
            <del>{regularPrice}</del>
          )}
        </div>

        <Link
          href={`/product/${encodeURIComponent(product.slug)}`}
          className="fk-product-view"
        >
          View product <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
}
