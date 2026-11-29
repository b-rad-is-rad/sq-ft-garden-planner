"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { createBed } from "@/lib/actions";
import { Plus } from "lucide-react";

export function AddBedButton() {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          await createBed();
        })
      }
    >
      <Plus className="size-4" />
      Add 4×4 bed
    </Button>
  );
}
