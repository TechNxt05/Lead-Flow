import { NextRequest } from "next/server";

import { errorResponse, successResponse } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";
import { updateLeadSchema } from "@/lib/validations/lead";

const leadInclude = {
  discussions: {
    orderBy: { createdAt: "desc" as const },
  },
};

type Params = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: NextRequest, { params }: Params) {
  const { id } = await params;

  try {
    const body = await request.json();
    const parsed = updateLeadSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message ?? "Invalid payload", 422);
    }

    const lead = await prisma.lead.update({
      where: { id },
      data: {
        ...(parsed.data.status ? { status: parsed.data.status } : {}),
        ...(parsed.data.followUpAt !== undefined ? { followUpAt: parsed.data.followUpAt } : {}),
      },
      include: leadInclude,
    });

    return successResponse(lead);
  } catch (error) {
    console.error(error);
    return errorResponse("Unable to update lead", 500);
  }
}
