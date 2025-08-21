import type { TrackResult } from '@/types/shipment';

export async function trackDHL(trackingNumber: string): Promise<TrackResult> {
  const url = `https://api-eu.dhl.com/track/shipments?trackingNumber=${encodeURIComponent(trackingNumber)}`;
  const res = await fetch(url, { headers: { 'DHL-API-Key': process.env.DHL_API_KEY!, Accept: 'application/json' } });
  const json = await res.json();
  const ship = json?.shipments?.[0];
  const events = (ship?.events || []).map((e: any) => ({
    status: e.status || e.statusCode || 'Event',
    description: e.description,
    location: e.location?.address?.addressLocality,
    time: e.timestamp,
  }));
  const eta = ship?.estimatedTimeOfDelivery;
  return { carrier: 'dhl', trackingNumber, events, eta, raw: json };
}
