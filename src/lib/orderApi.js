import { orders } from "@/data/orders";

const wait = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

export async function createOrder(payload) {
  await wait(700);

  return {
    success: true,
    message: "Demo order placed successfully.",
    data: {
      orderNo: "ORD-DEMO-1001",
      ...payload,
    },
  };
}

export async function getOrders() {
  await wait();

  return {
    success: true,
    data: orders,
  };
}

export async function updateOrderStatus(orderId, orderStatus) {
  await wait();

  return {
    success: true,
    message: "Demo order status updated.",
    data: {
      orderId,
      orderStatus,
    },
  };
}
