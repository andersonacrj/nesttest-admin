import type { Carrier } from '@/types/shipment';

export function detectCarrier(tracking: string): Carrier {
  const t = tracking.replace(/\s+/g, '');
  if (/^1Z[0-9A-Z]{16}$/i.test(t)) return 'ups';
  if (/^\d{12}$|^\d{15}$|^\d{20}$|^\d{22}$/.test(t)) return 'fedex';
  if (/^[A-Z]{2}\d{9}US$/i.test(t) || /^\d{20,22}$/.test(t)) return 'usps';
  if (/^\d{10}$/.test(t)) return 'dhl';
  return 'auto';
}
