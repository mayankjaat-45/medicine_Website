import { products } from "@/data/products";

const wait = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getProducts() {
  await wait();

  return {
    success: true,
    data: products,
  };
}

export async function getProductBySlug(slug) {
  await wait();

  const product = products.find((item) => item.slug === slug);

  return {
    success: true,
    data: product || null,
  };
}

export async function getAdminProducts() {
  await wait();

  return {
    success: true,
    data: products,
  };
}

export async function uploadProductsSheet(file) {
  await wait(700);

  return {
    success: true,
    message: "Demo: Product sheet uploaded successfully.",
    data: {
      created: 12,
      updated: 3,
      failed: 0,
    },
  };
}
