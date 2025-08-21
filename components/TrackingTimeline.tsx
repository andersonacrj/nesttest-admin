// TrackingTimeline renders a vertical timeline of shipment and processing statuses.
// Each event includes a label, optional timestamp, and an icon representing the event.

"use client";

import {
  Package,
  Boxes,
  Truck,
  CheckCircle,
  Box,
  FlaskConical,
} from "lucide-react";

export type TrackingEvent = {
  status:
    | "received"
    | "packed"
    | "shipped_to_patient"
    | "delivered_to_patient"
    | "shipped_to_lab"
    | "delivered_to_lab";
  date?: string;
};

const statusInfo: Record<
  TrackingEvent["status"],
  { label: string; Icon: any }
> = {
  received: { label: "Order received", Icon: Box },
  packed: { label: "Order packed", Icon: Boxes },
  shipped_to_patient: { label: "Shipped to patient", Icon: Truck },
  delivered_to_patient: { label: "Delivered to patient", Icon: CheckCircle },
  shipped_to_lab: { label: "Shipped to lab", Icon: Truck },
  delivered_to_lab: { label: "Delivered to lab", Icon: FlaskConical },
};

interface TrackingTimelineProps {
  events: TrackingEvent[];
}

export default function TrackingTimeline({ events }: TrackingTimelineProps) {
  return (
    <ol className="relative border-l border-[var(--line)] ml-3">
      {events.map((event, idx) => {
        const { label, Icon } = statusInfo[event.status];
        const isLast = idx === events.length - 1;
        return (
          <li key={idx} className="mb-8 ml-4">
            <div className="absolute -left-3.5 mt-1 flex items-center justify-center h-6 w-6 rounded-full border border-[var(--line)] bg-[var(--bg)]">
              <Icon className="h-3.5 w-3.5 text-[var(--muted)]" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium">{label}</span>
              {event.date && (
                <span className="text-xs text-[var(--muted)]">
                  {new Date(event.date).toLocaleString()}
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}