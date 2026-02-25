import { notFound } from "next/navigation";
import { shopifyFetch } from "@/lib/shopify";
import ProductClient from "./ProductClient";

export default async function ProductPage({ params }) {
  const { handle } = await params;
  const decodedHandle = decodeURIComponent(handle);

  const query = `
    query ProductByHandle($handle: String!) {
      productByHandle(handle: $handle) {
        id
        title
        handle
        description
        featuredImage {
          url
          altText
        }
        images(first: 20) {
          edges {
            node {
              url
              altText
            }
          }
        }
        variants(first: 50) {
          edges {
            node {
              id
              title
              availableForSale
              selectedOptions {
                name
                value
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
  `;

  const data = await shopifyFetch(query, { handle: decodedHandle });
  const product = data?.data?.productByHandle;

  if (!product) return notFound();

  return <ProductClient product={product} />;
}
