import type { PostgrestSingleResponse } from '@supabase/supabase-js';

import { getSupabaseClient } from '@/lib/supabase/client';

export type ShipmentRow = {
  id: string;
  tracking: string;
  carrier: 'fedex'|'ups'|'usps'|'dhl';
  clinic: string;
  origin_state: string;
  dest_state: string;
  status: 'Label'|'Transit'|'Delivery'|'Delivered'|'Exception';
  updated_at: string;
  eta: string | null;
  created_at: string;
};

export async function fetchShipments(opts: {
  page?: number;
  pageSize?: number;
  q?: string;
  carrier?: string;
  status?: string;
}): Promise<{ items: ShipmentRow[]; total: number; }> {
  const supabase = getSupabaseClient();
  const page = opts.page ?? 1;
  const pageSize = opts.pageSize ?? 20;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let q = supabase.from('shipments').select('*', { count: 'exact' }).order('updated_at', { ascending: false });
  if (opts.q) {
    const like = `%${opts.q}%`;
    q = q.or(`tracking.ilike.${like},clinic.ilike.${like},origin_state.ilike.${like},dest_state.ilike.${like}`);
  }
  if (opts.carrier && opts.carrier !== 'all') q = q.eq('carrier', opts.carrier);
  if (opts.status && opts.status !== 'all') q = q.eq('status', opts.status);

  const { data, error, count } = await q.range(from, to) as PostgrestSingleResponse<ShipmentRow[]> & { count: number | null };
  if (error) throw error;
  return { items: data ?? [], total: count ?? 0 };
}

export async function fetchKpis(): Promise<{
  total30d: number; onTimePct: number; avgTransitDays: number; exceptions: number;
}> {
  const supabase = getSupabaseClient();
  const since = new Date(Date.now() - 30*24*3600*1000).toISOString();
  const { data, error } = await supabase
    .from('shipments')
    .select('status, updated_at, created_at, eta');
  if (error) throw error;

  const last30 = (data ?? []).filter(r => new Date(r.created_at) >= new Date(since));
  const total = last30.length;
  const exceptions = last30.filter(r => r.status === 'Exception').length;
  const delivered = last30.filter(r => r.status === 'Delivered');
  // naive on-time: delivered where eta >= updated_at date
  const onTime = delivered.filter(r => r.eta && new Date(r.updated_at) <= new Date(r.eta)).length;
  const onTimePct = total ? Math.round((onTime/total)*1000)/10 : 0;
  const transitDays = delivered.map(r => {
    const start = new Date(r.created_at).getTime();
    const end = new Date(r.updated_at).getTime();
    return (end - start) / (1000*3600*24);
  });
  const avgTransit = transitDays.length ? transitDays.reduce((a,b)=>a+b,0)/transitDays.length : 0;
  return { total30d: total, onTimePct, avgTransitDays: Math.round(avgTransit*10)/10, exceptions };
}

export async function fetchSeries(): Promise<Array<{date: string; count: number}>> {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from('shipments')
    .select('created_at');
  if (error) throw error;
  const map = new Map<string, number>();
  (data ?? []).forEach(r => {
    const d = new Date(r.created_at).toISOString().slice(0,10);
    map.set(d, (map.get(d) ?? 0) + 1);
  });
  return Array.from(map.entries()).sort((a,b)=> a[0] < b[0] ? -1 : 1).map(([date,count])=> ({ date, count }));
}

//Orders
// lib/supabase/queries.ts
export async function fetchOrders() {
  // buscar dados do backend ou retornar mock
  return [
    { id: '1', name: 'John Doe', tests: 'A1C, LDL', status: 'Shipped', createdAt: '2025-08-20' },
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
    // ...
  ];
}
export async function fetchOrder(id: string) {
  // buscar dados do backend ou retornar mock
  return {
    id,
    name: 'John Doe',
    email: 'john@example.com',
    address: '123 Main St.',
    tests: 'A1C, LDL',
    barcode: 'ABC123XYZ',
    lab: 'LabCorp',
    tracking: { toPatient: '1Z999...', toLab: '1Z888...' },
    events: [
      { status: 'Received', date: '2025-08-19' },
      { status: 'Packed', date: '2025-08-19' },
      // ...
    ],
    trackingLocations: [
      { name: 'Warehouse', left: '15%', top: '80%' },
      { name: 'Patient', left: '50%', top: '55%' },
      { name: 'Lab', left: '85%', top: '30%' },
    ],
  };
}

