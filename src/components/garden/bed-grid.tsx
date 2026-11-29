"use client";

import { useState, useTransition } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { getVegetable } from "@/lib/vegetables";
import { getPlantCount, getMinimumSquareFeet, isUndersized } from "@/lib/spacing";
import { SectionDots } from "./section-dots";
import { VegetablePicker } from "./vegetable-picker";
import { combineSections, setSectionVegetable, splitSection } from "@/lib/actions";
import { Scissors, Combine, X, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SectionData {
  id: string;
  row: number;
  col: number;
  width: number;
  height: number;
  vegetableId: string | null;
}

const BED_SIZE = 4;

export function BedGrid({
  bedId,
  sections,
  cellSize = 76,
}: {
  bedId: string;
  sections: SectionData[];
  cellSize?: number;
}) {
  const [mergeMode, setMergeMode] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [openSectionId, setOpenSectionId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function toggleMergeMode() {
    setMergeMode((m) => !m);
    setSelected(new Set());
    setError(null);
  }

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleCombine() {
    setError(null);
    startTransition(async () => {
      try {
        await combineSections(bedId, Array.from(selected));
        setSelected(new Set());
        setMergeMode(false);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Could not combine those squares");
      }
    });
  }

  function handleSplit(sectionId: string) {
    startTransition(async () => {
      await splitSection(sectionId);
      setOpenSectionId(null);
    });
  }

  function handleSetVegetable(sectionId: string, vegetableId: string | null) {
    startTransition(async () => {
      await setSectionVegetable(sectionId, vegetableId);
      setOpenSectionId(null);
    });
  }

  return (
    <div className="inline-flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={mergeMode ? "default" : "outline"}
          onClick={toggleMergeMode}
        >
          <Combine className="size-3.5" />
          {mergeMode ? "Cancel combine" : "Combine squares"}
        </Button>
        {mergeMode && (
          <Button
            type="button"
            size="sm"
            variant="secondary"
            disabled={selected.size < 2 || isPending}
            onClick={handleCombine}
          >
            Combine {selected.size || ""} selected
          </Button>
        )}
        {error && <span className="text-xs text-destructive font-mono">{error}</span>}
      </div>

      <div
        className="relative grid rounded-md border-2 border-primary/70 bg-[oklch(0.93_0.03_100)] shadow-sm p-2"
        style={{
          gridTemplateColumns: `repeat(${BED_SIZE}, ${cellSize}px)`,
          gridTemplateRows: `repeat(${BED_SIZE}, ${cellSize}px)`,
        }}
      >
        {sections.map((section) => {
          const veg = getVegetable(section.vegetableId);
          const isSelected = selected.has(section.id);
          const area = section.width * section.height;
          const undersized = veg ? isUndersized(veg.perSquareFoot, section.width, section.height) : false;
          const warningMessage =
            veg && undersized
              ? `${veg.name} needs ${getMinimumSquareFeet(veg.perSquareFoot)} sq ft of space — this square is only ${area} sq ft. Combine squares to fit it.`
              : undefined;
          const content = (
            <div
              key={section.id}
              role="button"
              tabIndex={0}
              onClick={mergeMode ? () => toggleSelect(section.id) : undefined}
              className={cn(
                "relative border border-primary/30 bg-card overflow-hidden transition-colors cursor-pointer group",
                isSelected && "ring-2 ring-inset ring-accent bg-accent/10",
                !mergeMode && "hover:bg-secondary/60",
                undersized && "border-destructive bg-destructive/15 hover:bg-destructive/25"
              )}
              style={{
                gridColumn: `${section.col + 1} / span ${section.width}`,
                gridRow: `${section.row + 1} / span ${section.height}`,
              }}
            >
              {veg && (
                <>
                  <SectionDots vegetable={veg} widthFt={section.width} heightFt={section.height} />
                  <span className="absolute bottom-0.5 left-1 right-5 truncate text-[9px] leading-tight font-mono text-foreground/70 bg-card/70 rounded px-0.5">
                    {veg.name}
                  </span>
                  <span className="absolute bottom-0.5 right-1 text-[9px] leading-tight font-mono font-semibold text-primary bg-card/70 rounded px-0.5">
                    {getPlantCount(veg.perSquareFoot, section.width, section.height)}
                  </span>
                </>
              )}
              {!veg && !mergeMode && (
                <span className="absolute inset-0 flex items-center justify-center text-muted-foreground/40 text-xl font-heading opacity-0 group-hover:opacity-100 transition-opacity">
                  +
                </span>
              )}
              {area > 1 && (
                <span className="absolute top-0.5 right-1 text-[9px] font-mono text-muted-foreground/70">
                  {section.width}×{section.height}
                </span>
              )}
              {undersized && warningMessage && (
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <span className="absolute top-0.5 left-0.5 z-10 flex items-center justify-center rounded-full bg-destructive text-white size-4" />
                    }
                  >
                    <TriangleAlert className="size-2.5" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-48 text-center">{warningMessage}</TooltipContent>
                </Tooltip>
              )}
            </div>
          );

          if (mergeMode) return content;

          return (
            <Popover
              key={section.id}
              open={openSectionId === section.id}
              onOpenChange={(open) => setOpenSectionId(open ? section.id : null)}
            >
              <PopoverTrigger render={content} nativeButton={false} />
              <PopoverContent className="p-2 w-auto" align="start">
                <div className="flex flex-col gap-2">
                  {veg && (
                    <div className="flex items-center justify-between px-1">
                      <span className="text-sm font-medium">{veg.name}</span>
                      <span className="text-xs font-mono text-muted-foreground">
                        {getPlantCount(veg.perSquareFoot, section.width, section.height)} plants
                      </span>
                    </div>
                  )}
                  <VegetablePicker
                    hasSelection={!!veg}
                    onSelectAction={(key) => handleSetVegetable(section.id, key)}
                    onClearAction={() => handleSetVegetable(section.id, null)}
                  />
                  {area > 1 && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="justify-start text-muted-foreground"
                      onClick={() => handleSplit(section.id)}
                    >
                      <Scissors className="size-3.5" />
                      Split into 1×1 squares
                    </Button>
                  )}
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="justify-start text-muted-foreground"
                    onClick={() => setOpenSectionId(null)}
                  >
                    <X className="size-3.5" />
                    Close
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          );
        })}
      </div>
    </div>
  );
}
