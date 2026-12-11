import "server-only";

export type StoreImage = {
  id: number;
  src: string;
  thumbnail: string;
  alt: string;
};

export type StorePrice = {
  price: string;
  regular_price: string;
  sale_price: string;
  currency_code: string;
  currency_symbol: string;
  currency_minor_unit: number;
};

export type StoreProduct = {
  id: number;
  name: string;
  slug: string;
  sku: string;
  short_description: string;
  description: string;
  permalink: string;
  prices: StorePrice;
  images: StoreImage[];
  categories: Array<{
    id: number;
    name: string;
    slug: string;
  }>;
  average_rating: string;
  review_count: number;
  on_sale: boolean;
  is_in_stock: boolean;
  is_purchasable: boolean;
  has_options: boolean;
};

export type StoreCategory = {
  id: number;
  name: string;
  slug: string;
  description: string;
  count: number;
  image: StoreImage | null;
};

export type StoreResult<T> = {
  configured: boolean;
  data: T[];
  totalPages: number;
  error: string | null;
};

export type ProductSort =
  | "date"
  | "popularity"
  | "rating"
  | "price"
  | "title";

export type ProductQuery = {
  search?: string;
  slug?: string;
  category?: string;
  featured?: boolean;
  page?: number;
  perPage?: number;
  orderBy?: ProductSort;
  order?: "asc" | "desc";
};

function getStoreBaseUrl(): URL | null {
  const raw = process.env.WOOCOMMERCE_STORE_URL?.trim();

  if (!raw) {
    return null;
  }

  try {
    const url = new URL(raw);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }

    if (url.username || url.password) {
      return null;
    }

    if (url.search || url.hash) {
      return null;
    }

    url.pathname = url.pathname.replace(/\/+$/, "");

    return url;
  } catch {
    return null;
  }
}

function getEndpoint(resource: string): URL | null {
  const base = getStoreBaseUrl();

  if (!base) return null;

  const prefix = base.pathname.replace(/\/+$/, "");
  const endpoint = new URL(
    `${prefix}/wp-json/wc/store/v1/${resource}`,
    base.origin
  );

  return endpoint;
}

async function requestCollection<T>(
  resource: string,
  parameters: URLSearchParams
): Promise<StoreResult<T>> {
  const endpoint = getEndpoint(resource);

  if (!endpoint) {
    return {
      configured: false,
      data: [],
      totalPages: 0,
      error: null
    };
  }

  endpoint.search = parameters.toString();

  try {
    const response = await fetch(endpoint.toString(), {
      method: "GET",
      headers: {
        Accept: "application/json"
      },
      cache: "no-store",
      signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {
      return {
        configured: true,
        data: [],
        totalPages: 0,
        error: "The store catalogue is temporarily unavailable."
      };
    }

    const json: unknown = await response.json();

    if (!Array.isArray(json)) {
      return {
        configured: true,
        data: [],
        totalPages: 0,
        error: "The store returned an unexpected catalogue response."
      };
    }

    const totalPagesHeader = response.headers.get("X-WP-TotalPages");
    const totalPages = Math.max(1, Number(totalPagesHeader) || 1);

    return {
      configured: true,
      data: json as T[],
      totalPages,
      error: null
    };
  } catch {
    return {
      configured: true,
      data: [],
      totalPages: 0,
      error: "We could not reach the store. Please try again."
    };
  }
}

export async function getStoreProducts(
  query: ProductQuery = {}
): Promise<StoreResult<StoreProduct>> {
  const parameters = new URLSearchParams();

  const page = Math.min(1000, Math.max(1, query.page ?? 1));
  const perPage = Math.min(24, Math.max(1, query.perPage ?? 12));

  parameters.set("page", String(page));
  parameters.set("per_page", String(perPage));
  parameters.set("orderby", query.orderBy ?? "date");
  parameters.set("order", query.order ?? "desc");
  parameters.set("catalog_visibility", "visible");

  if (query.search?.trim()) {
    parameters.set("search", query.search.trim().slice(0, 100));
  }

  if (query.slug?.trim()) {
    parameters.set("slug", query.slug.trim());
  }

  if (query.category?.trim()) {
    parameters.set("category", query.category.trim());
  }

  if (query.featured === true) {
    parameters.set("featured", "true");
  }

  return requestCollection<StoreProduct>("products", parameters);
}

export async function getStoreCategories(): Promise<
  StoreResult<StoreCategory>
> {
  const parameters = new URLSearchParams({
    hide_empty: "true",
    per_page: "100",
    orderby: "count",
    order: "desc"
  });

  return requestCollection<StoreCategory>(
    "products/categories",
    parameters
  );
}

export function formatStorePrice(
  rawPrice: string,
  currencyCode: string,
  minorUnit: number,
  currencySymbol: string
): string {
  const integerPrice = Number(rawPrice);

  if (!Number.isFinite(integerPrice)) {
    return "Price unavailable";
  }

  const decimals = Math.min(4, Math.max(0, minorUnit));
  const amount = integerPrice / Math.pow(10, decimals);

  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currencyCode,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(amount);
  } catch {
    return `${currencySymbol}${amount.toFixed(decimals)}`;
  }
}

export function stripHtml(value: string): string {
  return value
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}
