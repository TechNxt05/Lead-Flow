"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { createLead } from "@/features/leads/api/leads-api";
import { leadsQueryKey } from "@/features/leads/hooks/use-leads";

export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createLead,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: leadsQueryKey });
      toast.success("Lead added");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
}
