import { isAfter, isBefore, isToday, parseISO } from "date-fns";

import type { Lead } from "@/features/leads/types/lead";

export function getLatestDiscussionNote(lead: Lead) {
  return lead.discussions[0]?.note ?? "No discussion logged yet.";
}

export function getLatestDiscussionDate(lead: Lead) {
  return lead.discussions[0]?.createdAt ?? null;
}

export function isLeadOverdue(lead: Lead) {
  if (!lead.followUpAt) return false;
  const followUp = parseISO(lead.followUpAt);
  return isBefore(followUp, new Date()) && !isToday(followUp);
}

export function splitLeadsByFollowUp(leads: Lead[]) {
  const now = new Date();

  const todaysFollowUps = leads.filter((lead) => {
    if (!lead.followUpAt) return false;
    return isToday(parseISO(lead.followUpAt));
  });

  const rest = leads.filter((lead) => {
    if (!lead.followUpAt) return true;
    return !isToday(parseISO(lead.followUpAt));
  });

  const sortedTodaysFollowUps = todaysFollowUps.sort((a, b) => {
    if (!a.followUpAt || !b.followUpAt) return 0;
    return parseISO(a.followUpAt).getTime() - parseISO(b.followUpAt).getTime();
  });

  const sortedRest = rest.sort((a, b) => {
    if (!a.followUpAt && !b.followUpAt) return 0;
    if (!a.followUpAt) return 1;
    if (!b.followUpAt) return -1;

    const aDate = parseISO(a.followUpAt);
    const bDate = parseISO(b.followUpAt);
    const aFuture = isAfter(aDate, now);
    const bFuture = isAfter(bDate, now);

    if (aFuture && !bFuture) return 1;
    if (!aFuture && bFuture) return -1;
    return aDate.getTime() - bDate.getTime();
  });

  return { todaysFollowUps: sortedTodaysFollowUps, rest: sortedRest };
}
