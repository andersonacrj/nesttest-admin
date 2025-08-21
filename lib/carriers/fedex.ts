import type { TrackResult } from '@/types/shipment';

let FEDEX_TOKEN: { token: string; exp: number } | null = null;

async function token() {
  const now = Date.now();
  if (FEDEX_TOKEN && FEDEX_TOKEN.exp > now + 60_000) return FEDEX_TOKEN.token;
  const res = await fetch('https://apis.fedex.com/oauth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: process.env.FEDEX_CLIENT_ID!,
      client_secret: process.env.FEDEX_CLIENT_SECRET!,
    }),
  });
  const data = await res.json();
  FEDEX_TOKEN = { token: data.access_token, exp: Date.now() + data.expires_in * 1000 };
  return FEDEX_TOKEN.token;
}

export async function trackFedEx(trackingNumber: string): Promise<TrackResult> {
  const tok = await token();
  const res = await fetch('https://apis.fedex.com/track/v1/trackingnumbers', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${tok}`,
      'Content-Type': 'application/json',
      'x-locale': 'en_US',
    },
    body: JSON.stringify({
      includeDetailedScans: true,
      trackingInfo: [{ trackingNumberInfo: { trackingNumber } }],
    }),
  });
  const json = await res.json();
  const ship = json?.output?.completeTrackResults?.[0]?.trackResults?.[0];
  const scans = ship?.scanEvents || ship?.scanDetails || [];
  const events = scans.map((e: any) => ({
    status: e.eventDescription || e.scanType || 'Event',
    description: e.exceptionDescription || e.eventDescription,
    location: [e.scanLocation?.city, e.scanLocation?.stateOrProvinceCode, e.scanLocation?.countryCode].filter(Boolean).join(', '),
    time: e.date || e.dateAndTime,
  }));
  const eta = ship?.estimatedDeliveryDate || ship?.dateAndTimes?.find((d: any) => d.type === 'ESTIMATED_DELIVERY')?.dateTime;
  return { carrier: 'fedex', trackingNumber, events, eta, raw: json };
}
