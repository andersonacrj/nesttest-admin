'use client';
import { create } from 'zustand';

export type Shipment = {
  id: string; tracking: string; provider: 'FedEx'|'UPS'|'USPS'|'DHL';
  clinic: string; origin: string; state: string;
  status: 'Label'|'Transit'|'Delivery'|'Delivered'|'Exception';
  updated: string; eta: string;
};

const mock: Shipment[] = Array.from({length: 16}).map((_, i)=> ({
  id: String(i+1),
  tracking: 'NT' + (100000 + i),
  provider: (['FedEx','UPS','USPS','DHL'] as const)[i%4],
  clinic: ['Sunrise OB/GYN','CarePoint','NorthBay','Unity'][i%4],
  origin: ['CA','TX','FL','NY'][i%4],
  state: ['CA','TX','FL','NY','WA','MA'][i%6],
  status: (['Label','Transit','Delivery','Delivered','Exception'] as const)[i%5],
  updated: '2025-08-' + String((i%9)+1).padStart(2,'0'),
  eta: '2025-08-' + String((i%7)+20).padStart(2,'0')
}));

export const useShipments = create<{ q: string; setQ: (v:string)=>void; items: Shipment[] }>((set)=> ({
  q: '',
  setQ: (v)=> set({ q: v }),
  items: mock
}));
