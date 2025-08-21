import type { TrackResult } from '@/types/shipment';

export async function trackUSPS(trackingNumber: string): Promise<TrackResult> {
  const xml = `<TrackRequest USERID="${process.env.USPS_USER_ID}"><TrackID ID="${trackingNumber}"></TrackID></TrackRequest>`;
  const url = `https://secure.shippingapis.com/ShippingAPI.dll?API=TrackV2&XML=${encodeURIComponent(xml)}`;
  const res = await fetch(url);
  const text = await res.text();
  const summary = /<TrackSummary>(.*?)<\/TrackSummary>/s.exec(text)?.[1];
  const details = [...text.matchAll(/<TrackDetail>(.*?)<\/TrackDetail>/g)].map((m) => m[1]);
  const events = [
    summary ? { status: 'Summary', description: summary } : undefined,
    ...details.map((d) => ({ status: 'Detail', description: d })),
  ].filter(Boolean) as any[];
  return { carrier: 'usps', trackingNumber, events, raw: text };
}
