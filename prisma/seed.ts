import { LeadStatus, PrismaClient } from "@prisma/client";
import { addDays, addHours, subDays, subHours } from "date-fns";

const prisma = new PrismaClient();

async function main() {
  await prisma.discussion.deleteMany();
  await prisma.lead.deleteMany();

  const now = new Date();

  const seeds = [
    {
      name: "Sarah Connor",
      company: "Acme Corp",
      phone: "555-0190",
      status: LeadStatus.PROPOSAL_SENT,
      followUpAt: addHours(now, 3),
      discussions: [
        { note: "Sent pricing proposal PDF. Needs manager review.", createdAt: subHours(now, 2) },
        { note: "Discovery call completed. Budget approved for Q2.", createdAt: subDays(now, 1) },
      ],
    },
    {
      name: "Hank Scorpio",
      company: "Globex",
      phone: "555-0133",
      status: LeadStatus.NEW,
      followUpAt: null,
      discussions: [{ note: "Inbound website form lead. Requested demo.", createdAt: subHours(now, 5) }],
    },
    {
      name: "Bill Lumbergh",
      company: "Initech",
      phone: "555-0147",
      status: LeadStatus.CONTACTED,
      followUpAt: subHours(now, 4),
      discussions: [
        { note: "Left a voicemail with assistant for callback.", createdAt: subDays(now, 1) },
        { note: "Follow-up email sent with case studies.", createdAt: subDays(now, 2) },
      ],
    },
    {
      name: "Bruce Wayne",
      company: "Wayne Enterprises",
      phone: "555-0177",
      status: LeadStatus.WON,
      followUpAt: addDays(now, 2),
      discussions: [
        { note: "Contract signed. Kickoff next week.", createdAt: subDays(now, 7) },
        { note: "Sent onboarding checklist and team access.", createdAt: subDays(now, 6) },
      ],
    },
    {
      name: "Diana Prince",
      company: "Themyscira Labs",
      phone: "555-0198",
      status: LeadStatus.QUALIFIED,
      followUpAt: addHours(now, 7),
      discussions: [
        { note: "Qualified after product fit review.", createdAt: subDays(now, 3) },
        { note: "Initial intro over referral channel.", createdAt: subDays(now, 5) },
      ],
    },
  ];

  for (const lead of seeds) {
    await prisma.lead.create({
      data: {
        name: lead.name,
        company: lead.company,
        phone: lead.phone,
        status: lead.status,
        followUpAt: lead.followUpAt,
        discussions: {
          create: lead.discussions.map((discussion) => ({
            note: discussion.note,
            createdAt: discussion.createdAt,
          })),
        },
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Seed completed");
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
