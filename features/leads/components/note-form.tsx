"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  isPending: boolean;
  onSubmit: (payload: { note: string; followUpAt?: string | null }) => Promise<void> | void;
};

export function NoteForm({ isPending, onSubmit }: Props) {
  const [note, setNote] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!note.trim()) return;

    const followUpAt =
      date && time ? new Date(`${date}T${time}`).toISOString() : date ? new Date(date).toISOString() : null;

    await onSubmit({ note, followUpAt });
    setNote("");
    setDate("");
    setTime("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Textarea
        placeholder="Log a new discussion..."
        value={note}
        onChange={(event) => setNote(event.target.value)}
        className="min-h-24"
      />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <Input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        <Input type="time" value={time} onChange={(event) => setTime(event.target.value)} />
        <Button type="submit" disabled={isPending || !note.trim()}>
          {isPending ? "Saving..." : "Save Note"}
        </Button>
      </div>
    </form>
  );
}
