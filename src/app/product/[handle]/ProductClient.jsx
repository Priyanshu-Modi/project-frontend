"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { addToCart } from "@/app/cart/actions";
import toast from "react-hot-toast";

export default function ProductClient({ product }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);

  const images = product?.images?.edges?.map((e) => e.node) || [];
  const variants = product?.variants?.edges?.map((e) => e.node) || [];

  const [activeImage, setActiveImage] = useState(images?.[0]?.url || "");
  const [qty, setQty] = useState(1);
  const [isPending, startTransition] = useTransition();

  const [selectedVariantId, setSelectedVariantId] = useState(
    variants?.[0]?.id || null,
  );

  const selectedVariant = useMemo(() => {
    return variants.find((v) => v.id === selectedVariantId) || variants?.[0];
  }, [variants, selectedVariantId]);

  const price = selectedVariant?.price?.amount;
  const currency = selectedVariant?.price?.currencyCode;
  const isAvailable = selectedVariant?.availableForSale;

  // async function handleAddToCart() {
  //   if (!selectedVariant?.id) return;

  //   setAdding(true);

  //   try {
  //     await addToCart(selectedVariant.id, qty);
  //     router.push("/cart");
  //     router.refresh();
  //   } finally {
  //     setAdding(false);
  //   }
  // }

  // async function handleAddToCart() {
  //   if (!selectedVariant?.id) return;

  //   try {
  //     setAdding(true);
  //     await addToCart(selectedVariant.id, qty);

  //     toast.success("Added to cart!");
  //     router.push("/cart");
  //   } catch (e) {
  //     toast.error("Failed to add to cart");
  //   } finally {
  //     setAdding(false);
  //   }
  // }

  async function handleAddToCart() {
    if (!selectedVariant?.id) return;

    const toastId = toast.loading("Adding to cart...");

    try {
      await addToCart(selectedVariant.id, qty);

      toast.success("Added to cart!", { id: toastId });

      router.push("/cart");
      router.refresh();
    } catch (err) {
      toast.error("Failed to add to cart", { id: toastId });
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* LEFT: Gallery */}
        <div>
          <div className="overflow-hidden rounded-2xl bg-gray-100">
            {activeImage ? (
              <img
                src={activeImage}
                alt={product?.title}
                className="h-[520px] w-full object-cover"
              />
            ) : (
              <div className="flex h-[520px] items-center justify-center text-sm text-gray-500">
                No Image
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="mt-4 grid grid-cols-5 gap-3">
              {images.slice(0, 10).map((img) => {
                const isActive = img.url === activeImage;

                return (
                  <button
                    key={img.url}
                    onClick={() => setActiveImage(img.url)}
                    className={`overflow-hidden rounded-xl border transition ${
                      isActive
                        ? "border-gray-900"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.altText || product.title}
                      className="h-20 w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* RIGHT: Info */}
        <div>
          <h1 className="text-3xl font-semibold text-gray-900">
            {product.title}
          </h1>

          <p className="mt-3 text-xl font-semibold text-gray-900">
            {price ? `${currency} ${Number(price).toFixed(2)}` : "—"}
          </p>

          <p className="mt-6 text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* Variants */}
          {variants.length > 1 && (
            <div className="mt-8">
              <p className="text-sm font-medium text-gray-900">Variants</p>

              <select
                value={selectedVariantId || ""}
                onChange={(e) => setSelectedVariantId(e.target.value)}
                className="mt-3 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm outline-none focus:border-gray-900"
              >
                {variants.map((v) => (
                  <option
                    key={v.id}
                    value={v.id}
                    disabled={!v.availableForSale}
                  >
                    {v.title} {v.availableForSale ? "" : "(Sold out)"}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Quantity */}
          <div className="mt-6">
            <p className="text-sm font-medium text-gray-900">Quantity</p>

            <div className="mt-3 flex w-40 items-center overflow-hidden rounded-xl ">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="h-10 w-20 rounded-xl border border-gray-200 text-lg font-semibold hover:bg-gray-50"
              >
                −
              </button>

              <input
                value={qty}
                onChange={(e) =>
                  setQty(Math.max(1, Number(e.target.value || 1)))
                }
                type="number"
                min={1}
                className="w-full  py-3 text-center text-sm outline-none"
              />

              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="h-10 w-20 rounded-xl border border-gray-200 text-lg font-semibold hover:bg-gray-50"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to cart */}
          <div className="mt-8">
            <button
              onClick={handleAddToCart}
              disabled={!isAvailable || adding}
              className={`w-full rounded-xl px-4 py-4 text-sm font-semibold text-white transition ${
                !isAvailable || adding
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gray-900 hover:bg-gray-800"
              }`}
            >
              {adding ? "Adding..." : !isAvailable ? "Sold Out" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
