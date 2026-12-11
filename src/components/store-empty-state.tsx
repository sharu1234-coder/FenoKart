import Link from "next/link";
import { PackageSearch } from "lucide-react";

type Props = {
  title?: string;
  description?: string;
  showShopLink?: boolean;
};

export default function StoreEmptyState({
  title = "Our first collection is being prepared.",
  description = "Thoughtful products will appear here as they become available.",
  showShopLink = false
}: Props) {
  return (
    <div className="fk-store-empty">
      <div className="fk-empty-icon">
        <PackageSearch size={28} />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      {showShopLink && (
        <Link href="/shop" className="fk-text-link">
          Explore all products
        </Link>
      )}
    </div>
  );
}
