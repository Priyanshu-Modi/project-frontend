"use server";

import { cookies } from "next/headers";
import { shopifyFetch } from "@/lib/shopify";

const CART_COOKIE = "shopify_cart_id";

/** Get current cartId from cookie */
async function getCartId() {
  const cookieStore = await cookies();
  return cookieStore.get(CART_COOKIE)?.value || null;
}

/** Save cartId into cookie */
async function setCartId(cartId) {
  const cookieStore = await cookies();

  cookieStore.set(CART_COOKIE, cartId, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });
}

/** Delete cart cookie */
export async function clearCartCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(CART_COOKIE);
}

/** Create cart and add first item */
async function createCartWithItem(variantId, quantity) {
  const mutation = `
    mutation CartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart {
          id
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const res = await shopifyFetch(mutation, {
    input: {
      lines: [{ merchandiseId: variantId, quantity }],
    },
  });

  const errors = res?.data?.cartCreate?.userErrors;
  if (errors?.length) console.log("cartCreate errors:", errors);

  const newCartId = res?.data?.cartCreate?.cart?.id;
  if (!newCartId) return null;

  await setCartId(newCartId);
  return newCartId;
}

/** Add item to cart (creates cart if needed) */
export async function addToCart(variantId, quantity) {
  const cartId = await getCartId();

  // If cart exists -> add line
  if (cartId) {
    const mutation = `
      mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) {
          cart { id }
          userErrors { field message }
        }
      }
    `;

    const res = await shopifyFetch(mutation, {
      cartId,
      lines: [{ merchandiseId: variantId, quantity }],
    });

    const errors = res?.data?.cartLinesAdd?.userErrors;
    if (errors?.length) {
      console.log("cartLinesAdd errors:", errors);
    }

    return;
  }

  // Else create new cart
  await createCartWithItem(variantId, quantity);
}

/** Fetch cart from Shopify using cookie cartId */
export async function getCart() {
  const cartId = await getCartId();
  if (!cartId) return null;

  const query = `
    query GetCart($cartId: ID!) {
      cart(id: $cartId) {
        id
        checkoutUrl
        totalQuantity
        cost {
          subtotalAmount { amount currencyCode }
          totalAmount { amount currencyCode }
        }
        lines(first: 50) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  product {
                    handle
                    title
                  }
                  image {
                    url
                    altText
                  }
                  price {
                    amount
                    currencyCode
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  const res = await shopifyFetch(query, { cartId });

  // If Shopify returns null (cart expired / deleted)
  return res?.data?.cart || null;
}

/**
 * Safe cart fetch:
 * - If cart is invalid/expired, clears cookie
 */
export async function getCartSafe() {
  const cart = await getCart();

  if (!cart) {
    await clearCartCookie();
    return null;
  }

  return cart;
}

/** Update quantity of a cart line */
export async function updateCartLine(lineId, quantity) {
  const cartId = await getCartId();
  if (!cartId) return;

  const mutation = `
    mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart { id }
        userErrors { field message }
      }
    }
  `;

  const res = await shopifyFetch(mutation, {
    cartId,
    lines: [{ id: lineId, quantity }],
  });

  const errors = res?.data?.cartLinesUpdate?.userErrors;
  if (errors?.length) console.log("cartLinesUpdate errors:", errors);
}

/** Remove a line from cart */
export async function removeCartLine(lineId) {
  const cartId = await getCartId();
  if (!cartId) return;

  const mutation = `
    mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart { id }
        userErrors { field message }
      }
    }
  `;

  const res = await shopifyFetch(mutation, {
    cartId,
    lineIds: [lineId],
  });

  const errors = res?.data?.cartLinesRemove?.userErrors;
  if (errors?.length) console.log("cartLinesRemove errors:", errors);
}
