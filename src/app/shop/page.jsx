import Link from "next/link";
import { shopifyFetch } from "@/lib/shopify";

export default async function ShopPage() {
  const query = `
  {
    products(first: 54) {
      edges {
        node {
          id
          title
          handle
          description
          featuredImage {
            url
            altText
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
  `;

  const data = await shopifyFetch(query);
  const products = data?.data?.products?.edges || [];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Header */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="text-sm text-gray-500">
            <Link href="/" className="hover:text-gray-900">
              Home
            </Link>{" "}
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Shop</span>
          </div>

          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
                Shop All Products
              </h1>
              <p className="mt-1 text-gray-600">
                Explore our latest collection — clean, premium and modern.
              </p>
            </div>

            {/* Search + Sort */}
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              {/* Search */}
              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition focus:border-gray-900"
                />
              </div>

              {/* Sort */}
              <select className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none transition focus:border-gray-900 sm:w-52">
                <option>Sort: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Shop Layout */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">
          {/* Sidebar Filters (UI Only) */}
          <aside className="hidden lg:block">
            <div className="sticky top-10 space-y-8">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>

                <div className="mt-6 space-y-6">
                  {/* Category */}
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Category
                    </p>
                    <div className="mt-3 space-y-2 text-sm text-gray-700">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="h-4 w-4" />
                        All Products
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="h-4 w-4" />
                        New Arrivals
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="h-4 w-4" />
                        Best Sellers
                      </label>
                    </div>
                  </div>

                  {/* Price */}
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Price Range
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <input
                        type="number"
                        placeholder="Min"
                        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-gray-900"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-gray-900"
                      />
                    </div>
                  </div>

                  {/* Button */}
                  <button className="w-full rounded-xl bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-gray-800">
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <section>
            {/* Result Count */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Showing{" "}
                <span className="font-medium text-gray-900">
                  {products.length}
                </span>{" "}
                products
              </p>

              {/* Mobile filter button */}
              <button className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-900 shadow-sm hover:bg-gray-50 lg:hidden">
                Filters
              </button>
            </div>

            {/* Products */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {products.map(({ node }) => {
                const img = node?.featuredImage?.url;
                const price = node?.priceRange?.minVariantPrice?.amount;
                const currency =
                  node?.priceRange?.minVariantPrice?.currencyCode;

                return (
                  <Link
                    key={node.id}
                    href={`/product/${node.handle}`}
                    className="group rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden rounded-t-2xl bg-gray-100">
                      {img ? (
                        <img
                          src={img}
                          alt={node?.featuredImage?.altText || node.title}
                          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-72 items-center justify-center text-sm text-gray-500">
                          No Image
                        </div>
                      )}

                      {/* Quick View Button */}
                      <div className="absolute bottom-4 left-4 right-4 translate-y-6 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <button className="w-full rounded-xl bg-white/90 px-4 py-3 text-sm font-medium text-gray-900 shadow-sm backdrop-blur hover:bg-white">
                          View Product
                        </button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="line-clamp-1 text-base font-semibold text-gray-900">
                        {node.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm text-gray-600">
                        {node.description}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <p className="text-base font-semibold text-gray-900">
                          {price
                            ? `${currency} ${Number(price).toFixed(2)}`
                            : "—"}
                        </p>

                        <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900">
                          Shop →
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Pagination UI (Frontend Only) */}
            <div className="mt-12 flex items-center justify-center gap-2">
              <button className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50">
                Prev
              </button>

              <button className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-medium text-white">
                1
              </button>

              <button className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50">
                2
              </button>

              <button className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50">
                3
              </button>

              <button className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50">
                Next
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
