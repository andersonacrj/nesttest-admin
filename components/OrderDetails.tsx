// OrderDetails component shows detailed information about a specific order.
// It displays patient information, test details, addresses, barcodes and
// a tracking timeline. Data is fetched via React Query from an API.

"use client";

import { useQuery } from "@tanstack/react-query";

import TrackingMap from "./TrackingMap";
import type { TrackingEvent } from "./TrackingTimeline";
import TrackingTimeline from "./TrackingTimeline";

// Define the shape of an order record; this extends the summary with more fields.
type OrderDetails = {
  id: string;
  patientName: string;
  patientEmail: string;
  patientAddress: string;
  barcode: string;
  tests: string;
  labName: string;
  labAddress: string;
  status: TrackingEvent["status"];
  createdAt: string;
  trackingEvents: TrackingEvent[];
  trackingNumbers?: {
    toPatient?: string;
    toLab?: string;
  };
  // Optional list of coordinates or positions for a map component. Each entry
  // corresponds to a waypoint along the shipping route. If omitted, the map
  // component will use default locations.
  trackingLocations?: { name: string; left: string; top: string }[];
};

// Placeholder fetch; in a real app this would call an API to get order by ID.
async function fetchOrder(id: string): Promise<OrderDetails> {
  // Simulate API result with dummy data
  return {
    id,
    patientName: "John Doe",
    patientEmail: "john@example.com",
    patientAddress: "123 Main St, Anytown, CA 12345",
    barcode: "1234567890",
    tests: "COVID PCR, Flu A/B",
    labName: "ABC Diagnostics",
    labAddress: "456 Lab Rd, Labtown, NY 54321",
    status: "shipped_to_lab",
    createdAt: new Date().toISOString(),
    trackingEvents: [
      { status: "received", date: new Date().toISOString() },
      { status: "packed", date: new Date().toISOString() },
      { status: "shipped_to_patient", date: new Date().toISOString() },
      { status: "delivered_to_patient", date: new Date().toISOString() },
      { status: "shipped_to_lab", date: new Date().toISOString() },
      { status: "delivered_to_lab", date: new Date().toISOString() },
    ],
    trackingNumbers: {
      toPatient: "UPS123456",
      toLab: "UPS654321",
    },
    trackingLocations: [
      { name: "Distribution Center", left: "28%", top: "70%" },
      { name: "Patient", left: "45%", top: "55%" },
      { name: "Lab", left: "80%", top: "35%" },
    ],
  };
}

export default function OrderDetailsPage({ orderId }: { orderId: string }) {
  const { data, isLoading } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => fetchOrder(orderId),
    staleTime: 30_000,
  });

  if (isLoading || !data) {
    return (
      <div className="card p-4 text-center text-[var(--muted)]">
        Loading order…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Patient & Test Info */}
      <div className="card p-4">
        <h3 className="text-sm font-medium mb-3">Patient Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-[var(--muted)] mb-1">Name</p>
            <p className="font-medium">{data.patientName}</p>
          </div>
          <div>
            <p className="text-[var(--muted)] mb-1">Email</p>
            <p className="font-medium">{data.patientEmail}</p>
          </div>
          <div className="md:col-span-2">
            <p className="text-[var(--muted)] mb-1">Address</p>
            <p className="font-medium">{data.patientAddress}</p>
          </div>
        </div>
      </div>

      <div className="card p-4">
        <h3 className="text-sm font-medium mb-3">Test & Lab Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-[var(--muted)] mb-1">Tests Ordered</p>
            <p className="font-medium">{data.tests}</p>
          </div>
          <div>
            <p className="text-[var(--muted)] mb-1">Barcode</p>
            <p className="font-medium flex items-center gap-2">
              {data.barcode}
            </p>
          </div>
          <div>
            <p className="text-[var(--muted)] mb-1">Lab Name</p>
            <p className="font-medium">{data.labName}</p>
          </div>
          <div>
            <p className="text-[var(--muted)] mb-1">Lab Address</p>
            <p className="font-medium">{data.labAddress}</p>
          </div>
        </div>
      </div>

      {/* Tracking */}
      <div className="card p-4">
        <h3 className="text-sm font-medium mb-3">Tracking</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <p className="text-xs text-[var(--muted)] mb-2">Timeline</p>
            <TrackingTimeline events={data.trackingEvents} />
          </div>
          <div className="space-y-3">
            <p className="text-xs text-[var(--muted)]">Tracking Numbers</p>
            {data.trackingNumbers?.toPatient && (
              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium">To Patient:</span>
                {data.trackingNumbers.toPatient}
              </div>
            )}
            {data.trackingNumbers?.toLab && (
              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium">To Lab:</span>
                {data.trackingNumbers.toLab}
              </div>
            )}
          </div>
        </div>
        {/* Map showing the shipping route */}
        <div className="mt-6">
          <p className="text-xs text-[var(--muted)] mb-2">Route Map</p>
          <TrackingMap locations={data.trackingLocations ?? []} />
        </div>
      </div>
    </div>
  );
}