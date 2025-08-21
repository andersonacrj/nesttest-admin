'use client';
import { useQuery } from '@tanstack/react-query';
import { fetchSeries } from '@/lib/supabase/queries';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function SeriesChart(){
  const { data, isLoading } = useQuery({ queryKey: ['series'], queryFn: fetchSeries, staleTime: 60_000 });

  return (
    <div className="card p-4 h-80">
      {isLoading ? <div className="grid place-items-center h-full text-[var(--muted)]">Loading chart…</div> : (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Line type="monotone" dataKey="count" />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export function BarByCarrier({ series }: { series: Array<{name: string; value: number}> }){
  return (
    <div className="card p-4 h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={series}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
