'use client';

import { Package, Truck, Hourglass, CheckCircle2 } from 'lucide-react';

const items = [
    {
        title: 'Total shipment',
        value: '19,329',
        sub: '758 items',
        icon: Package,
    },
    {
        title: 'In transit',
        value: '12,000',
        sub: '',
        icon: Truck,
    },
    {
        title: 'Pending packages',
        value: '345',
        sub: '',
        icon: Hourglass,
    },
    {
        title: 'Delivered',
        value: '7,000',
        sub: '46 items',
        icon: CheckCircle2,
    },
];

export default function KpiCards() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {items.map(({ title, value, sub, icon: Icon }) => (
                <div key={title} className="card p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-neutral-700 dark:text-neutral-200" />
                    </div>
                    <div>
                        <div className="text-xs text-[var(--muted)]">{title}</div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-bold">{value}</span>
                            {sub && <span className="text-[11px] text-[var(--muted)]">{sub}</span>}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
