'use client';
import { useQuery } from '@tanstack/react-query';

import { fetchKpis } from '@/lib/supabase/queries';

export default function KpiCards(){
  const { data, isLoading } = useQuery({ queryKey: ['kpis'], queryFn: fetchKpis, staleTime: 30_000 });
  const k = data || { total30d: 0, onTimePct: 0, avgTransitDays: 0, exceptions: 0 };
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="card p-4"><div className="text-xs text-[var(--muted)]">Total Shipments (30d)</div><div className="text-2xl font-bold">{isLoading ? '…' : k.total30d}</div></div>
      <div className="card p-4"><div className="text-xs text-[var(--muted)]">On-time %</div><div className="text-2xl font-bold">{isLoading ? '…' : `${k.onTimePct}%`}</div></div>
      <div className="card p-4"><div className="text-xs text-[var(--muted)]">Avg. Transit (days)</div><div className="text-2xl font-bold">{isLoading ? '…' : k.avgTransitDays}</div></div>
      <div className="card p-4"><div className="text-xs text-[var(--muted)]">Exceptions</div><div className="text-2xl font-bold">{isLoading ? '…' : k.exceptions}</div></div>
    </div>
  );
}
