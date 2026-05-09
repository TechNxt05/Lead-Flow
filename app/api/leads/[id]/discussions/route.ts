import { NextRequest } from "next/server";

import { errorResponse, successResponse } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";
import { createDiscussionSchema } from "@/lib/validations/lead";

const leadInclude = {
  discussions: {
    orderBy: { createdAt: "desc" as const },
  },
};

type Params = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, { params }: Params) {
  const { id: leadId } = await params;

  try {
    const body = await request.json();
    const parsed = createDiscussionSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message ?? "Invalid payload", 422);
    }

    const lead = await prisma.$transaction(async (tx) => {
      await tx.discussion.create({
        data: {
          leadId,
          note: parsed.data.note,
          followUpAt: parsed.data.followUpAt ?? null,
        },
      });

      if (parsed.data.followUpAt !== undefined) {
        await tx.lead.update({
          where: { id: leadId },
          data: { followUpAt: parsed.data.followUpAt },
        });
      }

      return tx.lead.findUnique({
        where: { id: leadId },
        include: leadInclude,
      });
    });

    if (!lead) return errorResponse("Lead not found", 404);
    return successResponse(lead, 201);
  } catch (error) {
    console.error(error);
    return errorResponse("Unable to add discussion", 500);
  }
}
