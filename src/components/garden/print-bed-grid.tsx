import { getVegetable } from "@/lib/vegetables";
import { getPlantCount } from "@/lib/spacing";
import { SectionDots } from "./section-dots";
import type { SectionData } from "./bed-grid";

const BED_SIZE = 4;
const CELL_SIZE = 64;

/** Static, non-interactive bed diagram for the printable garden plan. */
export function PrintBedGrid({ sections }: { sections: SectionData[] }) {
  return (
    <div
      className="relative grid border-2 border-primary/70"
      style={{
        gridTemplateColumns: `repeat(${BED_SIZE}, ${CELL_SIZE}px)`,
        gridTemplateRows: `repeat(${BED_SIZE}, ${CELL_SIZE}px)`,
      }}
    >
      {sections.map((section) => {
        const veg = getVegetable(section.vegetableId);
        const area = section.width * section.height;
        return (
          <div
            key={section.id}
            className="relative border border-primary/30"
            style={{
              gridColumn: `${section.col + 1} / span ${section.width}`,
              gridRow: `${section.row + 1} / span ${section.height}`,
            }}
          >
            {veg && (
              <>
                <SectionDots vegetable={veg} widthFt={section.width} heightFt={section.height} dotClassName="bg-foreground" />
                <span className="absolute bottom-0.5 left-1 right-5 truncate text-[8px] leading-tight font-mono text-foreground">
                  {veg.name}
                </span>
                <span className="absolute bottom-0.5 right-1 text-[8px] leading-tight font-mono font-semibold text-foreground">
                  {getPlantCount(veg.perSquareFoot, section.width, section.height)}
                </span>
              </>
            )}
            {area > 1 && (
              <span className="absolute top-0.5 right-1 text-[8px] font-mono text-muted-foreground">
                {section.width}×{section.height}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
