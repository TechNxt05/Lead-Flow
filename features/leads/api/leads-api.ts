import type {
  CreateDiscussionInput,
  CreateLeadInput,
  Lead,
  UpdateLeadInput,
} from "@/features/leads/types/lead";

type ApiResponse<T> = { data: T };
type ApiError = { error?: string };

async function handleResponse<T>(response: Response): Promise<T> {
  const payload = (await response.json()) as ApiResponse<T> & ApiError;
  if (!response.ok) {
    throw new Error(payload.error ?? "Something went wrong");
  }
  return payload.data;
}

export async function getLeads() {
  const response = await fetch("/api/leads", { cache: "no-store" });
  return handleResponse<Lead[]>(response);
}

export async function createLead(input: CreateLeadInput) {
  const response = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return handleResponse<Lead>(response);
}

export async function updateLead(id: string, input: UpdateLeadInput) {
  const response = await fetch(`/api/leads/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return handleResponse<Lead>(response);
}

export async function addDiscussion(leadId: string, input: CreateDiscussionInput) {
  const response = await fetch(`/api/leads/${leadId}/discussions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return handleResponse<Lead>(response);
}
