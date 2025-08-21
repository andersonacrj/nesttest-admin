import { NextResponse } from 'next/server';
import { z } from 'zod';

import { detectCarrier } from '@/lib/carriers/detect';
import { trackDHL } from '@/lib/carriers/dhl';
import { trackFedEx } from '@/lib/carriers/fedex';
import { trackUPS } from '@/lib/carriers/ups';
import { trackUSPS } from '@/lib/carriers/usps';
import type { Carrier, TrackResult } from '@/types/shipment';

const Body = z.object({
  trackingNumber: z.string().min(5),
  carrier: z.enum(['fedex', 'ups', 'usps', 'dhl', 'auto']).default('auto'),
});

export async function POST(req: Request) {
  try {
    const body = Body.parse(await req.json());
    const carrier: Carrier = body.carrier === 'auto' ? detectCarrier(body.trackingNumber) : body.carrier;

    let data: TrackResult;
    switch (carrier) {
      case 'fedex': data = await trackFedEx(body.trackingNumber); break;
      case 'ups': data = await trackUPS(body.trackingNumber); break;
      case 'usps': data = await trackUSPS(body.trackingNumber); break;
      case 'dhl': data = await trackDHL(body.trackingNumber); break;
      default:
        return NextResponse.json({ error: 'Unable to detect carrier' }, { status: 400 });
    }
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? 'Tracking error' }, { status: 400 });
  }
}
