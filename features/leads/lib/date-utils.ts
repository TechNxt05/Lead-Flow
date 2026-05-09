import { format, formatDistanceToNowStrict, isToday, parseISO } from "date-fns";

export function formatRelativeTime(isoDate?: string | null) {
  if (!isoDate) return "No discussions yet";
  return `${formatDistanceToNowStrict(parseISO(isoDate), { addSuffix: true })}`;
}

export function formatFollowUpLabel(isoDate?: string | null) {
  if (!isoDate) return null;
  const date = parseISO(isoDate);
  if (isToday(date)) {
    return `Today, ${format(date, "h:mm a")}`;
  }
  return format(date, "MMM d, h:mm a");
}
