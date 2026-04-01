// ============================================================
// Shopify Storefront API Client
// Uses GraphQL — no extra packages needed
// ============================================================

const STORE_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
const STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;
const API_VERSION = '2024-01';

const ENDPOINT = `https://${STORE_DOMAIN}/api/${API_VERSION}/graphql.json`;

/**
 * Execute a Storefront API GraphQL query
 */
export async function shopifyFetch({ query, variables = {} }) {
  if (!STORE_DOMAIN || !STOREFRONT_TOKEN) {
    console.warn(
      '[Shopify] Missing env vars: VITE_SHOPIFY_STORE_DOMAIN or VITE_SHOPIFY_STOREFRONT_TOKEN'
    );
    return { data: null, errors: [{ message: 'Missing Shopify credentials' }] };
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }

    const json = await res.json();
    return json;
  } catch (err) {
    console.error('[Shopify] Fetch error:', err);
    return { data: null, errors: [{ message: err.message }] };
  }
}

// ============================================================
// Queries
// ============================================================

/** Fetch all published products */
export const GET_PRODUCTS = `
  query GetProducts($first: Int!, $after: String) {
    products(first: $first, after: $after, sortKey: CREATED_AT, reverse: true) {
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        node {
          id
          title
          handle
          description
          tags
          featuredImage {
            url
            altText
          }
          images(first: 3) {
            edges {
              node {
                url
                altText
              }
            }
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
            maxVariantPrice {
              amount
              currencyCode
            }
          }
          variants(first: 10) {
            edges {
              node {
                id
                title
                availableForSale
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

/** Fetch single product by handle */
export const GET_PRODUCT_BY_HANDLE = `
  query GetProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      title
      handle
      description
      descriptionHtml
      tags
      featuredImage {
        url
        altText
      }
      images(first: 6) {
        edges {
          node {
            url
            altText
          }
        }
      }
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      variants(first: 20) {
        edges {
          node {
            id
            title
            availableForSale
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

// ============================================================
// Helpers
// ============================================================

/**
 * Format price from Shopify (e.g. "120.00" + "USD" → "$120")
 */
export function formatPrice(amount, currencyCode = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

/**
 * Extract nodes from GraphQL edges
 */
export function extractNodes(connection) {
  return connection?.edges?.map((e) => e.node) ?? [];
}

/**
 * Check if credentials are configured
 */
export function isShopifyConfigured() {
  return (
    STORE_DOMAIN &&
    STOREFRONT_TOKEN &&
    STORE_DOMAIN !== 'your-store.myshopify.com' &&
    STOREFRONT_TOKEN !== 'your-storefront-api-token-here'
  );
}
