import { z } from "zod";

export const leadStatusEnum = z.enum([
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "PROPOSAL_SENT",
  "WON",
  "LOST",
]);

export const createLeadSchema = z.object({
  name: z.string().min(1, "Name is required").max(120, "Name is too long"),
  company: z.string().max(120).optional().nullable(),
  phone: z.string().max(40).optional().nullable(),
});

export const updateLeadSchema = z.object({
  status: leadStatusEnum.optional(),
  followUpAt: z.coerce.date().nullable().optional(),
});

export const createDiscussionSchema = z.object({
  note: z.string().min(1, "Note is required").max(2000, "Note is too long"),
  followUpAt: z.coerce.date().nullable().optional(),
});
