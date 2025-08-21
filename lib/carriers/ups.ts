import type { TrackResult } from '@/types/shipment';

let UPS_TOKEN: { token: string; exp: number } | null = null;

async function token() {
  const now = Date.now();
  if (UPS_TOKEN && UPS_TOKEN.exp > now + 60_000) return UPS_TOKEN.token;
  const creds = Buffer.from(`${process.env.UPS_CLIENT_ID}:${process.env.UPS_CLIENT_SECRET}`).toString('base64');
  const res = await fetch('https://onlinetools.ups.com/security/v1/oauth/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${creds}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
    },
    body: new URLSearchParams({ grant_type: 'client_credentials' }),
  });
  const data = await res.json();
  UPS_TOKEN = { token: data.access_token, exp: Date.now() + data.expires_in * 1000 };
  return UPS_TOKEN.token;
}

export async function trackUPS(trackingNumber: string): Promise<TrackResult> {
  const tok = await token();
  const url = `https://onlinetools.ups.com/api/track/v1/details/${trackingNumber}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${tok}`, Accept: 'application/json' },
  });
  const json = await res.json();
  const shipment = json?.trackResponse?.shipment?.[0];
  const activities = shipment?.package?.[0]?.activity || [];
  const events = activities.map((a: any) => ({
    status: a.status?.description || 'Event',
    description: a.activityLocation?.description,
    location: [a.activityLocation?.address?.city, a.activityLocation?.address?.stateProvince, a.activityLocation?.address?.country].filter(Boolean).join(', '),
    time: a.date && a.time ? `${a.date}T${a.time}` : undefined,
  }));
  const eta = shipment?.deliveryDate?.[0]?.date;
  return { carrier: 'ups', trackingNumber, events, eta, raw: json };
}
