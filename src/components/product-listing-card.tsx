import Link from "next/link";

type ProductCardItem = {
  id: string;
  slug: string;
  name: string;
  imageUrl: string;
  price: number;
  stock: number;
  category: { name: string } | null;
};

type ProductListingCardProps = {
  product: ProductCardItem;
  uncategorizedLabel: string;
  inStockLabel: string;
  outOfStockLabel: string;
  imageHeightClass?: string;
};

export function ProductListingCard({
  product,
  uncategorizedLabel,
  inStockLabel,
  outOfStockLabel,
  imageHeightClass = "h-52",
}: ProductListingCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group surface-card flex h-full min-h-[23rem] flex-col overflow-hidden hover:border-primary/30"
    >
      <div className={`${imageHeightClass} w-full overflow-hidden rounded-t-2xl bg-muted-bg`}>
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl}
            alt=""
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]"
          />
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="line-clamp-1 text-xs font-medium uppercase tracking-wide text-muted">
          {product.category?.name ?? uncategorizedLabel}
        </p>

        <h2 className="mt-2 line-clamp-2 min-h-[3rem] text-base font-semibold tracking-tight text-foreground group-hover:text-primary">
          {product.name}
        </h2>

        <div className="mt-3 min-h-6">
          {product.stock > 0 ? (
            <span className="inline-flex rounded-full bg-success/15 px-2 py-0.5 text-xs font-semibold text-success">
              {inStockLabel}
            </span>
          ) : (
            <span className="inline-flex rounded-full bg-error/15 px-2 py-0.5 text-xs font-semibold text-error">
              {outOfStockLabel}
            </span>
          )}
        </div>

        <p className="mt-auto pt-4 text-lg font-semibold tabular-nums text-foreground">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}
