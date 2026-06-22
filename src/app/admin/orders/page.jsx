"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getOrders, updateOrderStatus } from "@/lib/orderApi";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const res = await getOrders();
      setOrders(Array.isArray(res?.data) ? res.data : []);
    } catch (error) {
      console.log("Orders error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, orderStatus) => {
    try {
      await updateOrderStatus(orderId, orderStatus);

      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, orderStatus } : order,
        ),
      );
    } catch (error) {
      alert(error.message || "Status update failed");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/admin"
          className="mb-6 inline-block font-bold text-emerald-400"
        >
          ← Back to Dashboard
        </Link>

        <h1 className="text-4xl font-black">Orders</h1>

        <p className="mt-2 text-slate-400">
          Admin can view orders and update customer order status.
        </p>

        <div className="mt-8 overflow-x-auto rounded-3xl bg-slate-900">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-800 text-slate-300">
              <tr>
                <th className="p-4">Order No</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Prescription</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td className="p-4 text-slate-400" colSpan="7">
                    Loading orders...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td className="p-4 text-slate-400" colSpan="7">
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order._id} className="border-t border-slate-800">
                    <td className="p-4 font-bold">{order.orderNo}</td>
                    <td className="p-4">{order.customerName}</td>
                    <td className="p-4">{order.phone}</td>
                    <td className="p-4">₹{order.totalAmount}</td>
                    <td className="p-4">{order.paymentMethod}</td>

                    <td className="p-4">
                      {order.prescriptionRequired ? (
                        <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-bold text-orange-300">
                          Required
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-bold text-slate-300">
                          Not Required
                        </span>
                      )}
                    </td>

                    <td className="p-4">
                      <select
                        value={order.orderStatus}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        className="rounded-xl bg-slate-800 p-2 text-sm font-bold text-slate-200 outline-none"
                      >
                        <option>New</option>
                        <option>Confirmed</option>
                        <option>Packed</option>
                        <option>Shipped</option>
                        <option>Delivered</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-8 rounded-3xl bg-slate-900 p-6">
          <h2 className="text-xl font-black">Order Flow</h2>

          <p className="mt-2 text-sm text-slate-400">
            New → Confirmed → Packed → Shipped → Delivered. Prescription orders
            can be verified before confirmation after backend connection.
          </p>
        </div>
      </div>
    </main>
  );
}
