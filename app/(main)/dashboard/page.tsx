import KpiCards from '@/components/KpiCards';
import SeriesChart, { BarByCarrier } from '@/components/SeriesChart';
import { getSupabaseClient } from '@/lib/supabase/client';

async function fetchCarrierSeries(){
  // simple client-side aggregation via supabase-js is not available in server component;
  // using fetch on the client is better, but we'll fake a static placeholder here and the line chart pulls real series.
  return [
    { name: 'FedEx', value: 120 },
    { name: 'UPS', value: 95 },
    { name: 'USPS', value: 75 },
    { name: 'DHL', value: 40 }
  ];
}

export default async function Dashboard(){
  const carrierSeries = await fetchCarrierSeries();
  return (
    <div className="space-y-4">
      <KpiCards />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SeriesChart />
        <BarByCarrier series={carrierSeries} />
      </div>
    </div>
  );
}
