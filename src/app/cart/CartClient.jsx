"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { getCart, removeCartLine, updateCartLine } from "./actions";

import toast from "react-hot-toast";

export default function CartClient({ cart: initialCart }) {
  const [cart, setCart] = useState(initialCart);
  const [isPending, startTransition] = useTransition();

  async function refreshCart() {
    const c = await getCart();
    setCart(c);
  }

  // If user lands here after adding to cart, refresh once
  useEffect(() => {
    if (!cart) refreshCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lines = useMemo(() => {
    return cart?.lines?.edges?.map((e) => e.node) || [];
  }, [cart]);

  const total = cart?.cost?.totalAmount?.amount;
  const currency = cart?.cost?.totalAmount?.currencyCode;

  //   function handleQty(lineId, newQty) {
  //     if (newQty < 1) return;

  //     startTransition(async () => {
  //       await updateCartLine(lineId, newQty);
  //       await refreshCart();
  //     });
  //   }

  //   function handleQty(lineId, newQty) {
  //     if (newQty < 1) return;

  //     startTransition(async () => {
  //       await updateCartLine(lineId, newQty);
  //       await refreshCart();
  //        toast.success("Cart updated");
  //     });
  //   }

  function handleQty(lineId, newQty) {
    if (newQty < 1) return;

    const toastId = toast.loading("Updating cart...");

    startTransition(async () => {
      try {
        await updateCartLine(lineId, newQty);
        await refreshCart();
        toast.success("Cart updated", { id: toastId });
      } catch (err) {
        toast.error("Failed to update cart", { id: toastId });
      }
    });
  }

  //   function handleRemove(lineId) {
  //     startTransition(async () => {
  //       await removeCartLine(lineId);
  //       await refreshCart();
  //     });
  //   }

  //   function handleRemove(lineId) {
  //     startTransition(async () => {
  //       await removeCartLine(lineId);
  //       await refreshCart();
  //       toast.success("Item removed");
  //     });
  //   }

  function handleRemove(lineId) {
    const toastId = toast.loading("Removing item...");

    startTransition(async () => {
      try {
        await removeCartLine(lineId);
        await refreshCart();
        toast.success("Item removed", { id: toastId });
      } catch (err) {
        toast.error("Failed to remove item", { id: toastId });
      }
    });
  }

  if (!cart || lines.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
        <p className="text-base font-semibold text-gray-900">
          Your cart is empty
        </p>
        <p className="mt-2 text-sm text-gray-600">
          Add some products before checking out.
        </p>

        <Link
          href="/shop"
          className="mt-6 inline-flex rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
      {/* LEFT: Items */}
      <div className="space-y-5">
        {lines.map((line) => {
          const merch = line.merchandise;
          const product = merch?.product;
          const img = merch?.image?.url;

          return (
            <div
              key={line.id}
              className="flex gap-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              {/* Image */}
              <div className="h-28 w-28 overflow-hidden rounded-2xl bg-gray-100">
                {img ? (
                  <img
                    src={img}
                    alt={merch?.image?.altText || product?.title}
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>

              {/* Info */}
              <div className="flex-1">
                <Link
                  href={`/product/${product?.handle}`}
                  className="text-base font-semibold text-gray-900 hover:underline"
                >
                  {product?.title}
                </Link>

                <p className="mt-1 text-sm text-gray-600">{merch?.title}</p>

                <p className="mt-3 text-base font-semibold text-gray-900">
                  {merch?.price?.currencyCode}{" "}
                  {Number(merch?.price?.amount || 0).toFixed(2)}
                </p>

                {/* Qty */}
                <div className="mt-4 flex items-center gap-3">
                  <button
                    disabled={isPending}
                    onClick={() => handleQty(line.id, line.quantity - 1)}
                    className="h-10 w-10 rounded-xl border border-gray-200 text-lg font-semibold hover:bg-gray-50"
                  >
                    −
                  </button>

                  <span className="w-10 text-center text-sm font-semibold text-gray-900">
                    {line.quantity}
                  </span>

                  <button
                    disabled={isPending}
                    onClick={() => handleQty(line.id, line.quantity + 1)}
                    className="h-10 w-10 rounded-xl border border-gray-200 text-lg font-semibold hover:bg-gray-50"
                  >
                    +
                  </button>

                  <button
                    disabled={isPending}
                    onClick={() => handleRemove(line.id)}
                    className="ml-auto rounded-xl px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* RIGHT: Summary */}
      <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Order Summary</h2>

        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Items</span>
            <span className="font-semibold text-gray-900">
              {cart.totalQuantity}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Total</span>
            <span className="text-base font-semibold text-gray-900">
              {total ? `${currency} ${Number(total).toFixed(2)}` : "—"}
            </span>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <a
            href={cart.checkoutUrl}
            className="block w-full rounded-xl bg-gray-900 px-4 py-4 text-center text-sm font-semibold text-white hover:bg-gray-800"
          >
            Checkout
          </a>

          <Link
            href="/shop"
            className="block w-full rounded-xl border border-gray-200 px-4 py-4 text-center text-sm font-semibold text-gray-900 hover:bg-gray-50"
          >
            Continue Shopping
          </Link>
        </div>

        {/* {isPending && (
          <p className="mt-4 text-sm text-gray-500">Updating cart...</p>
        )} */}
      </div>
    </div>
  );
}
