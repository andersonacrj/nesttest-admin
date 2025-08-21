'use client';

import { PackageSearch, MapPin, Clock3, ChevronRight } from 'lucide-react';

export default function LiveTracking() {
    return (
        <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/70 dark:border-neutral-800 p-4 xl:col-span-1">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-neutral-700 dark:text-neutral-200">Live Tracking</h3>
            </div>

            <div className="space-y-4">
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-3">
                    <div className="flex items-center gap-2 text-xs text-neutral-600">
                        <PackageSearch className="w-4 h-4" />
                        <span className="font-medium">Tracking Number:</span>
                        <span className="text-neutral-500">#SAD-17809x5</span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                        <div className="rounded-lg bg-neutral-50 dark:bg-neutral-800 p-3">
                            <p className="text-neutral-500">Checking</p>
                            <p className="font-semibold">12:35</p>
                        </div>
                        <div className="rounded-lg bg-neutral-50 dark:bg-neutral-800 p-3">
                            <p className="text-neutral-500">In Transit</p>
                            <p className="font-semibold">02:00</p>
                        </div>
                        <div className="rounded-lg bg-neutral-50 dark:bg-neutral-800 p-3">
                            <p className="text-neutral-500">Out for Delivery</p>
                            <p className="font-semibold flex items-center gap-1">
                                <Clock3 className="w-4 h-4" /> 12:00 (Nov 2, 2023)
                            </p>
                        </div>
                        <div className="rounded-lg bg-neutral-50 dark:bg-neutral-800 p-3">
                            <p className="text-neutral-500">Destination</p>
                            <p className="font-semibold flex items-center gap-1">
                                <MapPin className="w-4 h-4" /> Dallas, TX
                            </p>
                        </div>
                    </div>

                    <button className="mt-3 w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-blue-600 text-white text-sm">
                        Track this order <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
