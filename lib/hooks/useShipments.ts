'use client';
import { useQuery } from '@tanstack/react-query';

import { fetchShipments } from '@/lib/supabase/queries';

export function useShipments(params: { page: number; pageSize: number; q?: string; carrier?: string; status?: string; }) {
  return useQuery({
    queryKey: ['shipments', params],
    queryFn: () => fetchShipments(params),
    staleTime: 30_000
  });
}
