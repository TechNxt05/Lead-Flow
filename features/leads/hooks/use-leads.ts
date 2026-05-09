"use client";

import { useQuery } from "@tanstack/react-query";

import { getLeads } from "@/features/leads/api/leads-api";

export const leadsQueryKey = ["leads"];

export function useLeads() {
  return useQuery({
    queryKey: leadsQueryKey,
    queryFn: getLeads,
  });
}
