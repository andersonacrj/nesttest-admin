export type Carrier = 'fedex' | 'ups' | 'usps' | 'dhl' | 'auto';

export interface TrackEvent {
  status: string;
  description?: string;
  location?: string;
  time?: string; // ISO
}

export interface TrackResult {
  carrier: Exclude<Carrier, 'auto'>;
  trackingNumber: string;
  events: TrackEvent[];
  eta?: string; // ISO
  raw?: any;
}
