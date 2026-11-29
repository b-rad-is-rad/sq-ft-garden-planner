"use client";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { VEGETABLES } from "@/lib/vegetables";
import { X } from "lucide-react";

function spacingLabel(perSquareFoot: number): string {
  if (perSquareFoot >= 1) return `${perSquareFoot}/sq ft`;
  return `1 per ${Math.round(1 / perSquareFoot)} sq ft`;
}

export function VegetablePicker({
  hasSelection,
  onSelectAction,
  onClearAction,
}: {
  hasSelection: boolean;
  onSelectAction: (key: string) => void;
  onClearAction: () => void;
}) {
  const cool = VEGETABLES.filter((v) => v.season === "cool").sort((a, b) =>
    a.name.localeCompare(b.name)
  );
  const warm = VEGETABLES.filter((v) => v.season === "warm").sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return (
    <Command className="w-72 rounded-lg border border-border">
      <CommandInput placeholder="Search vegetables & herbs…" />
      <CommandList>
        <CommandEmpty>No match found.</CommandEmpty>
        {hasSelection && (
          <>
            <CommandGroup>
              <CommandItem onSelect={onClearAction} className="text-destructive">
                <X className="size-3.5" />
                Clear this square
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
          </>
        )}
        <CommandGroup
          heading="Cool season"
          className="**:[[cmdk-group-heading]]:font-bold **:[[cmdk-group-heading]]:text-foreground"
        >
          {cool.map((v) => (
            <CommandItem key={v.key} value={v.name} onSelect={() => onSelectAction(v.key)}>
              <span className="flex-1">{v.name}</span>
              <span className="font-mono text-xs text-muted-foreground">
                {spacingLabel(v.perSquareFoot)}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup
          heading="Warm season"
          className="**:[[cmdk-group-heading]]:font-bold **:[[cmdk-group-heading]]:text-foreground"
        >
          {warm.map((v) => (
            <CommandItem key={v.key} value={v.name} onSelect={() => onSelectAction(v.key)}>
              <span className="flex-1">{v.name}</span>
              <span className="font-mono text-xs text-muted-foreground">
                {spacingLabel(v.perSquareFoot)}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
