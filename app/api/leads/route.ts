import { NextRequest } from "next/server";

import { successResponse, errorResponse } from "@/lib/api-response";
import { prisma } from "@/lib/prisma";
import { createLeadSchema } from "@/lib/validations/lead";

const leadInclude = {
  discussions: {
    orderBy: { createdAt: "desc" as const },
  },
};

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { updatedAt: "desc" },
      include: leadInclude,
    });

    return successResponse(leads);
  } catch (error) {
    console.error(error);
    return errorResponse("Unable to fetch leads", 500);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createLeadSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(parsed.error.issues[0]?.message ?? "Invalid payload", 422);
    }

    const lead = await prisma.lead.create({
      data: {
        name: parsed.data.name.trim(),
        company: parsed.data.company?.trim() || null,
        phone: parsed.data.phone?.trim() || null,
      },
      include: leadInclude,
    });

    return successResponse(lead, 201);
  } catch (error) {
    console.error(error);
    return errorResponse("Unable to create lead", 500);
  }
}
