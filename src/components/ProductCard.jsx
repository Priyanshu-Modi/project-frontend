import Link from "next/link";

export default function ProductCard({ product }) {
  const img = product?.featuredImage?.url;
  const price = product?.priceRange?.minVariantPrice?.amount;
  const currency = product?.priceRange?.minVariantPrice?.currencyCode;

  return (
    <Link
      href={`/product/${product.handle}`}
      className="group rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-t-2xl bg-gray-100">
        {img ? (
          <img
            src={img}
            alt={product?.featuredImage?.altText || product.title}
            className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-72 items-center justify-center text-sm text-gray-500">
            No Image
          </div>
        )}

        {/* Hover Button */}
        <div className="absolute bottom-4 left-4 right-4 translate-y-6 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="w-full rounded-xl bg-white/90 px-4 py-3 text-center text-sm font-medium text-gray-900 shadow-sm backdrop-blur hover:bg-white">
            View Product
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="line-clamp-1 text-base font-semibold text-gray-900">
          {product.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm text-gray-600">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-base font-semibold text-gray-900">
            {price ? `${currency} ${Number(price).toFixed(2)}` : "—"}
          </p>

          <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900">
            Shop →
          </span>
        </div>
      </div>
    </Link>
  );
}
