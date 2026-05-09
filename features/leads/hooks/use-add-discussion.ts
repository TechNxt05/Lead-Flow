"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { addDiscussion } from "@/features/leads/api/leads-api";
import { leadsQueryKey } from "@/features/leads/hooks/use-leads";
import type { Lead } from "@/features/leads/types/lead";

type AddDiscussionVariables = {
  leadId: string;
  note: string;
  followUpAt?: string | null;
};

export function useAddDiscussion() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ leadId, ...payload }: AddDiscussionVariables) =>
      addDiscussion(leadId, payload),
    onMutate: async ({ leadId, note, followUpAt }) => {
      await queryClient.cancelQueries({ queryKey: leadsQueryKey });
      const previousLeads = queryClient.getQueryData<Lead[]>(leadsQueryKey);
      const optimisticId = `optimistic-${Date.now()}`;
      const now = new Date().toISOString();

      queryClient.setQueryData<Lead[]>(leadsQueryKey, (current) =>
        (current ?? []).map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                followUpAt: followUpAt ?? lead.followUpAt,
                discussions: [
                  {
                    id: optimisticId,
                    leadId,
                    note,
                    createdAt: now,
                    followUpAt: followUpAt ?? null,
                  },
                  ...lead.discussions,
                ],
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
    onSuccess: () => toast.success("Discussion saved"),
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: leadsQueryKey });
    },
  });
}
