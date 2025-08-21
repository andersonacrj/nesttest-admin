
import OrderList from '@/components/OrderList';

export default function Orders() {
    return (
        <div className='space-y-6'>
            <h1 className='text-2xl font-bold'>Shipments</h1>
            <OrderList />
        </div>
    );
}
