'use client';

import { MoreHorizontal } from 'lucide-react';
import FedexLogo from '@/public/logos/fedex.svg';
import UpsLogo from '@/public/logos/ups.svg';
import UspsLogo from '@/public/logos/usps.svg';
import DhlLogo from '@/public/logos/dhl.svg';
import Image from 'next/image';

type Order = {
    status: 'Processing' | 'Ready';
    shipStatus: 'In Progress' | 'Shipped' | 'Delivered';
    date: string;
    po: string;
    order: string;
    customer: 'UPS' | 'FedEx' | 'USPS' | 'DHL';
    method: string;
    country: string;
};

const rows: Order[] = [
    {
        status: 'Processing',
        shipStatus: 'In Progress',
        date: '06/23/2020',
        po: 'A8CDC-0770697',
        order: 'Francis Lokeswau',
        customer: 'UPS',
        method: 'Air',
        country: 'USA',
    },
    {
        status: 'Ready',
        shipStatus: 'Shipped',
        date: '06/24/2020',
        po: 'A8CDC-0770701',
        order: 'Jasmine Carter',
        customer: 'FedEx',
        method: 'Ground',
        country: 'USA',
    },
];

const carrierLogos: Record<Order['customer'], any> = {
    UPS: UpsLogo,
    FedEx: FedexLogo,
    USPS: UspsLogo,
    DHL: DhlLogo,
};

export default function IncomingOrders() {
    return (
        <div className="card">
            <div className="p-4 flex items-center justify-between">
                <h3 className="text-sm font-medium">Incoming Orders</h3>
                <div className="text-xs text-[var(--muted)]">
                    <button className="px-3 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800">
                        Past 6 months
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="text-xs text-[var(--muted)] border-t border-b border-neutral-200 dark:border-neutral-800">
                        <tr>
                            <th className="px-4 py-3">Processing Status</th>
                            <th className="px-4 py-3">Ship Status</th>
                            <th className="px-4 py-3">Pu. Date</th>
                            <th className="px-4 py-3">PO</th>
                            <th className="px-4 py-3">Order Name</th>
                            <th className="px-4 py-3">Shipping Method</th>
                            <th className="px-4 py-3">Country</th>
                            <th className="px-4 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((r, i) => (
                            <tr
                                key={i}
                                className="border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
                            >
                                <td className="px-4 py-3">
                                    <span
                                        className={`px-2 py-1.5 rounded-lg text-xs ${r.status === 'Processing'
                                                ? 'bg-yellow-100 text-yellow-800'
                                                : 'bg-green-100 text-green-800'
                                            }`}
                                    >
                                        {r.status}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <span
                                        className={`px-2 py-1.5 rounded-lg text-xs ${r.shipStatus === 'Delivered'
                                                ? 'bg-green-100 text-green-800'
                                                : r.shipStatus === 'Shipped'
                                                    ? 'bg-blue-100 text-blue-800'
                                                    : 'bg-orange-100 text-orange-800'
                                            }`}
                                    >
                                        {r.shipStatus}
                                    </span>
                                </td>
                                <td className="px-4 py-3">{r.date}</td>
                                <td className="px-4 py-3">{r.po}</td>
                                <td className="px-4 py-3">{r.order}</td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={carrierLogos[r.customer]}
                                            alt={r.customer}
                                            width={20}
                                            height={20}
                                            className="object-contain"
                                        />
                                        {r.customer}
                                    </div>
                                </td>
                                <td className="px-4 py-3">{r.country}</td>
                                <td className="px-4 py-3">
                                    <div className="flex justify-end">
                                        <button className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-neutral-200 dark:border-neutral-800">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
