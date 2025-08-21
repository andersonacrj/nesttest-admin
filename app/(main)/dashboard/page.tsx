import IncomingOrders from '@/components/IncomingOrders';
import KpiCardsV2 from '@/components/KpiCardsV2';
import LiveTracking from '@/components/LiveTracking';
import { BarByCarrier } from '@/components/SeriesChart';
import SeriesChartV2 from '@/components/SeriesChartV2';

async function fetchCarrierSeries() {
  // simple client-side aggregation via supabase-js is not available in server component;
  // using fetch on the client is better, but we'll fake a static placeholder here and the line chart pulls real series.
  return [
    { name: 'FedEx', value: 120 },
    { name: 'UPS', value: 95 },
    { name: 'USPS', value: 75 },
    { name: 'DHL', value: 40 }
  ];
}

export default async function Dashboard() {
  const carrierSeries = await fetchCarrierSeries();
  return (
    <div className="space-y-4">
      {/* <KpiCards /> */}
      <KpiCardsV2 />
      {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SeriesChart />
        <BarByCarrier series={carrierSeries} />
      </div> */}


      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* left: line chart + bar by carrier */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/70 dark:border-neutral-800 p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
                Shipment Over Time
              </h3>
              <span className="text-xs text-neutral-500">Feb 2023</span>
            </div>
            <SeriesChartV2 />
          </div>

          <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/70 dark:border-neutral-800 p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
                Shipments by Carrier
              </h3>
              <span className="text-xs text-neutral-500">This month</span>
            </div>
            <BarByCarrier series={carrierSeries} />
          </div>
        </div>

        {/* right: live tracking */}
        <LiveTracking />

      </div>
      <IncomingOrders />
    </div>
  );
}
