// OrderList component displays a table of patient orders and their current shipment statuses.
// The table leverages the same table styling used elsewhere in the dashboard. Each row
// includes the patient name, test summary, current status, and actions to view details.

"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

// Define the shape of an order record. In a real application this would likely
// come from your API and include more fields such as tracking numbers.
export type OrderSummary = {
  id: string;
  patientName: string;
  tests: string;
  status:
    | "received"
    | "packed"
    | "shipped_to_patient"
    | "delivered_to_patient"
    | "shipped_to_lab"
    | "delivered_to_lab";
  createdAt: string;
};

// Placeholder fetch function; replace with a call to your API
async function fetchOrders(): Promise<OrderSummary[]> {
  // For demonstration, return static data. Replace this with a real fetch.
  return [
    {
      id: "1",
      patientName: "John Doe",
      tests: "COVID PCR, Flu A/B",
      status: "shipped_to_patient",
      createdAt: new Date().toISOString(),
    },
    {
      id: "2",
      patientName: "Jane Smith",
      tests: "Influenza A/B",
      status: "delivered_to_lab",
      createdAt: new Date().toISOString(),
    },
    {
      id: "3",
      patientName: "Mike Anderson",
      tests: "HIV Panel",
      status: "packed",
      createdAt: new Date().toISOString(),
    },
    {
      id: "4",
      patientName: "Emily Johnson",
      tests: "Blood Panel, Cholesterol",
      status: "received",
      createdAt: new Date().toISOString(),
    },
  ];
}

// Map statuses to display labels and badge styles
const statusStyles: Record<
  OrderSummary["status"],
  { label: string; className: string }
> = {
  received: {
    label: "Received",
    className: "bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-100",
  },
  packed: {
    label: "Packed",
    className: "bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100",
  },
  shipped_to_patient: {
    label: "Shipped to Patient",
    className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  },
  delivered_to_patient: {
    label: "Delivered to Patient",
    className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  },
  shipped_to_lab: {
    label: "Shipped to Lab",
    className: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
  },
  delivered_to_lab: {
    label: "Delivered to Lab",
    className: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  },
};

export default function OrderList() {
  const { data = [], isLoading } = useQuery({
    queryKey: ["orders"],
    queryFn: fetchOrders,
    staleTime: 30_000,
  });

  return (
    <div className="card">
      <div className="p-4 flex items-center justify-between border-b border-[var(--line)]">
        <h3 className="text-sm font-medium">Orders</h3>
        <div className="text-xs text-[var(--muted)]">
          Total: {data.length}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-xs text-[var(--muted)] border-b border-[var(--line)]">
            <tr>
              <th className="px-4 py-2 text-left">Patient Name</th>
              <th className="px-4 py-2 text-left">Tests Ordered</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Created</th>
              <th className="px-4 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-[var(--muted)]">
                  Loading…
                </td>
              </tr>
            ) : (
              data.map((order) => {
                const { label, className } = statusStyles[order.status];
                return (
                  <tr
                    key={order.id}
                    className="border-b border-[var(--line)] hover:bg-[color:var(--bg)_/_0.5]"
                  >
                    <td className="px-4 py-3">
                      <span className="font-medium text-sm">{order.patientName}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-[var(--muted)]">
                        {order.tests}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-2 py-1 rounded-md text-xs ${className}`}
                      >
                        {label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/orders/${order.id}`}
                        className="btn btn-outline text-xs"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}