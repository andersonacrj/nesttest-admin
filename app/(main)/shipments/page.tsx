import ShipmentTable from '@/components/ShipmentTable';
import TrackWidget from '@/components/TrackWidget';

export default function Shipments(){
  return (
    <div className='space-y-6'>
      <h1 className='text-2xl font-bold'>Shipments</h1>
      <TrackWidget />
      <ShipmentTable />
    </div>
  );
}
