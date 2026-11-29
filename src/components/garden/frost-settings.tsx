"use client";

import { useState, useTransition } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { updateSettings } from "@/lib/actions";

function toInputValue(date: Date | null): string {
  if (!date) return "";
  return date.toISOString().slice(0, 10);
}

export function FrostSettings({
  lastFrostDate,
  firstFrostDate,
}: {
  lastFrostDate: Date | null;
  firstFrostDate: Date | null;
}) {
  const [last, setLast] = useState(toInputValue(lastFrostDate));
  const [first, setFirst] = useState(toInputValue(firstFrostDate));
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(false);
    startTransition(async () => {
      await updateSettings(last ? new Date(last) : null, first ? new Date(first) : null);
      setSaved(true);
    });
  }

  return (
    <div className="flex flex-wrap items-end gap-4 rounded-lg border border-border bg-card p-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="last-frost" className="text-xs text-muted-foreground">
          Last spring frost
        </Label>
        <Input
          id="last-frost"
          type="date"
          value={last}
          onChange={(e) => {
            setLast(e.target.value);
            setSaved(false);
          }}
          className="w-40 font-mono text-sm"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="first-frost" className="text-xs text-muted-foreground">
          First fall frost
        </Label>
        <Input
          id="first-frost"
          type="date"
          value={first}
          onChange={(e) => {
            setFirst(e.target.value);
            setSaved(false);
          }}
          className="w-40 font-mono text-sm"
        />
      </div>
      <Button type="button" size="sm" disabled={isPending} onClick={handleSave}>
        {saved ? "Saved" : "Save dates"}
      </Button>
      <p className="text-xs text-muted-foreground basis-full">
        Add your frost dates to see actual calendar dates below. Leave blank to see
        general timing relative to your frost dates.
      </p>
    </div>
  );
}
