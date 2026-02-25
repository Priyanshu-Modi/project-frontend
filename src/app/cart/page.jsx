import Link from "next/link";
import CartClient from "./CartClient";
import { getCartSafe } from "./actions";

export default async function CartPage() {
  const cart = await getCartSafe();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500">
        <Link href="/" className="hover:text-gray-900">
          Home
        </Link>{" "}
        <span className="mx-2">/</span>
        <span className="text-gray-900 font-medium">Cart</span>
      </div>

      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-gray-900">
        Your Cart
      </h1>

      <p className="mt-2 text-gray-600">
        Review your items and proceed to checkout.
      </p>

      <div className="mt-10">
        <CartClient cart={cart} />
      </div>
    </div>
  );
}
