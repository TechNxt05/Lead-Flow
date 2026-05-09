export type LeadStatus =
  | "NEW"
  | "CONTACTED"
  | "QUALIFIED"
  | "PROPOSAL_SENT"
  | "WON"
  | "LOST";

export type Discussion = {
  id: string;
  note: string;
  createdAt: string;
  followUpAt: string | null;
  leadId: string;
};

export type Lead = {
  id: string;
  name: string;
  company: string | null;
  phone: string | null;
  status: LeadStatus;
  followUpAt: string | null;
  createdAt: string;
  updatedAt: string;
  discussions: Discussion[];
};

export type CreateLeadInput = {
  name: string;
  company?: string;
  phone?: string;
};

export type CreateDiscussionInput = {
  note: string;
  followUpAt?: string | null;
};

export type UpdateLeadInput = {
  status?: LeadStatus;
  followUpAt?: string | null;
};
