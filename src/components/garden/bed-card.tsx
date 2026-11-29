"use client";

import { useState, useTransition } from "react";
import { BedGrid, SectionData } from "./bed-grid";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteBed, renameBed } from "@/lib/actions";
import { Pencil, Trash2 } from "lucide-react";

export function BedCard({
  bed,
}: {
  bed: { id: string; name: string; sections: SectionData[] };
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(bed.name);
  const [, startTransition] = useTransition();

  function saveName() {
    setEditing(false);
    const trimmed = name.trim();
    if (!trimmed || trimmed === bed.name) {
      setName(bed.name);
      return;
    }
    startTransition(() => renameBed(bed.id, trimmed));
  }

  return (
    <div className="flex flex-col gap-2" data-bed-name={bed.name}>
      <div className="flex items-center gap-2">
        {editing ? (
          <Input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={saveName}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveName();
              if (e.key === "Escape") {
                setName(bed.name);
                setEditing(false);
              }
            }}
            className="h-8 w-48 font-heading text-lg"
          />
        ) : (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="group flex items-center gap-1.5 font-heading text-lg font-semibold text-foreground"
          >
            {bed.name}
            <Pencil className="size-3 opacity-0 group-hover:opacity-50 transition-opacity" />
          </button>
        )}
        <AlertDialog>
          <AlertDialogTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-7 ml-auto text-muted-foreground hover:text-destructive"
              />
            }
          >
            <Trash2 className="size-3.5" />
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete &ldquo;{bed.name}&rdquo;?</AlertDialogTitle>
              <AlertDialogDescription>
                This removes the bed and everything planted in it. This can&apos;t be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="bg-destructive text-white hover:bg-destructive/90"
                onClick={() => startTransition(() => deleteBed(bed.id))}
              >
                Delete bed
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
      <BedGrid bedId={bed.id} sections={bed.sections} />
    </div>
  );
}
