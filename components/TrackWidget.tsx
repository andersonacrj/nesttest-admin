'use client';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';

import { useRecent } from '@/lib/store/recent';

export default function TrackWidget(){
  const [tn, setTn] = useState('');
  const [carrier, setCarrier] = useState<'auto'|'fedex'|'ups'|'usps'|'dhl'>('auto');
  const recent = useRecent();

  const m = useMutation({
    mutationFn: async ({ trackingNumber, carrier }: { trackingNumber: string; carrier: string }) => {
      const res = await fetch('/api/track', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ trackingNumber, carrier })
      });
      if (!res.ok) throw new Error((await res.json()).error || 'Tracking error');
      return res.json();
    },
    onSuccess: (data) => {
      recent.add({ trackingNumber: data.trackingNumber, carrier: data.carrier, at: Date.now() });
    }
  });

  return (
    <div className="card p-4 space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <input value={tn} onChange={(e)=> setTn(e.target.value)} placeholder="Enter tracking number" className="input w-72" />
        <select value={carrier} onChange={(e)=> setCarrier(e.target.value as any)} className="input w-40">
          <option value="auto">Auto detect</option>
          <option value="fedex">FedEx</option>
          <option value="ups">UPS</option>
          <option value="usps">USPS</option>
          <option value="dhl">DHL</option>
        </select>
        <button onClick={()=> m.mutate({ trackingNumber: tn, carrier })} disabled={m.isPending || !tn} className="btn btn-primary">
          {m.isPending ? 'Tracking…' : 'Track'}
        </button>
      </div>

      {recent.items.length > 0 && (
        <div className="text-sm text-[var(--muted)]">
          Recent: {recent.items.map((r, i)=> (
            <button key={i} className="mx-1 underline" onClick={()=> { setTn(r.trackingNumber); setCarrier(r.carrier as any); }}>
              {r.trackingNumber} ({r.carrier})
            </button>
          ))}
          <button onClick={recent.clear} className="ml-3 text-primary underline">clear</button>
        </div>
      )}

      {m.isSuccess && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[var(--muted)]">
                <th className="text-left pb-2">Carrier</th>
                <th className="text-left pb-2">Tracking</th>
                <th className="text-left pb-2">ETA</th>
                <th className="text-left pb-2">Events</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[var(--line)]">
                <td className="py-3 font-medium">{m.data.carrier.toUpperCase()}</td>
                <td className="py-3">{m.data.trackingNumber}</td>
                <td className="py-3">{m.data.eta || '-'}</td>
                <td className="py-3">
                  <ul className="space-y-1">
                    {m.data.events?.slice(0,8).map((e: any, idx: number)=> (
                      <li key={idx} className="flex gap-2">
                        <span className="font-medium">{e.status}</span>
                        <span className="text-[var(--muted)]">— {e.description || e.location || ''}</span>
                        <span className="text-xs text-[var(--muted)]">{e.time || ''}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {m.isError && <div className="text-sm text-red-600">{(m.error as Error).message}</div>}
    </div>
  );
}
