"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { updateLead } from "@/features/leads/api/leads-api";
import { leadsQueryKey } from "@/features/leads/hooks/use-leads";
import type { Lead, UpdateLeadInput } from "@/features/leads/types/lead";

export function useUpdateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateLeadInput }) =>
      updateLead(id, payload),
    onMutate: async ({ id, payload }) => {
      await queryClient.cancelQueries({ queryKey: leadsQueryKey });
      const previousLeads = queryClient.getQueryData<Lead[]>(leadsQueryKey);

      queryClient.setQueryData<Lead[]>(leadsQueryKey, (current) =>
        (current ?? []).map((lead) =>
          lead.id === id
            ? {
                ...lead,
                ...payload,
                followUpAt: payload.followUpAt ?? lead.followUpAt,
              }
            : lead,
        ),
      );

      return { previousLeads };
    },
    onError: (error: Error, _variables, context) => {
      if (context?.previousLeads) {
        queryClient.setQueryData(leadsQueryKey, context.previousLeads);
      }
      toast.error(error.message);
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: leadsQueryKey });
    },
  });
}
