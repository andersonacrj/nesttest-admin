'use client';

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';

// ——— Linha: mantém mesmas cores (azul) e comportamento
const lineData = [
    { day: 1, shipments: 320 },
    { day: 4, shipments: 460 },
    { day: 7, shipments: 520 },
    { day: 10, shipments: 610 },
    { day: 13, shipments: 340 },
    { day: 16, shipments: 380 },
    { day: 19, shipments: 530 },
    { day: 22, shipments: 290 },
    { day: 25, shipments: 150 },
    { day: 28, shipments: 410 },
];

export default function SeriesChart() {
    return (
        <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tickMargin={8} />
                    <YAxis axisLine={false} tickLine={false} tickMargin={8} />
                    <Tooltip />
                    <Line
                        type="monotone"
                        dataKey="shipments"
                        stroke="#2563eb"        // mesma cor da linha (azul)
                        strokeWidth={3}
                        dot={false}
                        activeDot={{ r: 5 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
