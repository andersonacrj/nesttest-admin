import CreateOrderForm from '@/components/CreateOrderForm';

export default function NewOrderPage() {
    return (
        <div className='space-y-6'>
            <h1 className='text-2xl font-bold'>New Shipment</h1>
            <CreateOrderForm />
        </div>
    );
}
