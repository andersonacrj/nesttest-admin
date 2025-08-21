
import OrderDetails from '@/components/OrderDetails';

export default async function OrderDetailsPage({ params }: { params: { id: string } }) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Shipments</h1>
            <OrderDetails orderId={params.id} />
      </div>
    );
}
