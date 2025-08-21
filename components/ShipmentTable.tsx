'use client';
import { useState } from 'react';

import { useShipments } from '@/lib/hooks/useShipments';

export default function ShipmentTable() {
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [q, setQ] = useState('');
  const [carrier, setCarrier] = useState<'all'|'fedex'|'ups'|'usps'|'dhl'>('all');
  const [status, setStatus] = useState<'all'|'Label'|'Transit'|'Delivery'|'Delivered'|'Exception'>('all');

  const { data, isFetching, error } = useShipments({ page, pageSize, q, carrier, status });

  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="card p-4 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <input className="input w-64" placeholder="Search…" value={q} onChange={(e)=> { setPage(1); setQ(e.target.value); }} />
        <select className="input" value={carrier} onChange={(e)=> { setPage(1); setCarrier(e.target.value as any); }}>
          <option value="all">All carriers</option>
          <option value="fedex">FedEx</option>
          <option value="ups">UPS</option>
          <option value="usps">USPS</option>
          <option value="dhl">DHL</option>
        </select>
        <select className="input" value={status} onChange={(e)=> { setPage(1); setStatus(e.target.value as any); }}>
          <option value="all">All status</option>
          <option value="Label">Label</option>
          <option value="Transit">Transit</option>
          <option value="Delivery">Delivery</option>
          <option value="Delivered">Delivered</option>
          <option value="Exception">Exception</option>
        </select>
        <div className="text-sm text-[var(--muted)] ml-auto">
          {isFetching ? 'Loading…' : `${total} result(s)`}
        </div>
      </div>

      {error && <div className="text-sm text-red-600">{(error as any).message}</div>}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[var(--muted)]">
              <th className="text-left pb-2">Tracking #</th><th className="text-left pb-2">Carrier</th><th className="text-left pb-2">Clinic</th><th className="text-left pb-2">Origin</th><th className="text-left pb-2">Dest</th><th className="text-left pb-2">Status</th><th className="text-left pb-2">Updated</th><th className="text-left pb-2">ETA</th>
            </tr>
          </thead>
          <tbody>
            {data?.items?.map(it => (
              <tr key={it.id} className="border-t border-[var(--line)]">
                <td className="py-3 font-mono">{it.tracking}</td>
                <td className="uppercase">{it.carrier}</td>
                <td>{it.clinic}</td>
                <td>{it.origin_state}</td>
                <td>{it.dest_state}</td>
                <td>{it.status}</td>
                <td>{new Date(it.updated_at).toLocaleString()}</td>
                <td>{it.eta ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between pt-2">
        <div className="text-sm text-[var(--muted)]">Page {page} of {totalPages}</div>
        <div className="flex gap-2">
          <button className="btn btn-outline" disabled={page<=1} onClick={()=> setPage(p=> Math.max(1,p-1))}>Prev</button>
          <button className="btn btn-outline" disabled={page>=totalPages} onClick={()=> setPage(p=> Math.min(totalPages,p+1))}>Next</button>
        </div>
      </div>
    </div>
  );
}
