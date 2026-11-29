import { getAllSections, getSettings } from "@/lib/actions";
import { getPlantedVegetables } from "@/lib/plant-list";
import { getVegetableSchedule } from "@/lib/schedule";
import { FrostSettings } from "@/components/garden/frost-settings";
import { ScheduleCell } from "@/components/garden/schedule-cell";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function SchedulePage() {
  const [sections, settings] = await Promise.all([getAllSections(), getSettings()]);
  const veggies = getPlantedVegetables(sections);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-semibold tracking-tight">Planting schedule</h1>
        <p className="text-muted-foreground mt-1">
          When to start, plant, and harvest everything in your garden.
        </p>
      </div>

      <FrostSettings
        lastFrostDate={settings.lastFrostDate}
        firstFrostDate={settings.firstFrostDate}
      />

      {veggies.length === 0 ? (
        <div className="rounded-lg border-2 border-dashed border-border p-12 text-center">
          <p className="font-heading text-xl mb-2">No schedule yet</p>
          <p className="text-muted-foreground">
            Plant a few squares in the garden to see their timing here.
          </p>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vegetable</TableHead>
              <TableHead>Start indoors</TableHead>
              <TableHead>Plant / sow</TableHead>
              <TableHead>Harvest</TableHead>
              <TableHead>Fall crop</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {veggies.map((veg) => {
              const schedule = getVegetableSchedule(
                veg,
                settings.lastFrostDate,
                settings.firstFrostDate
              );
              return (
                <TableRow key={veg.key}>
                  <TableCell className="font-medium align-top">
                    <div className="flex flex-col gap-1">
                      <span>{veg.name}</span>
                      <Badge
                        variant="outline"
                        className={`w-fit text-[10px] ${
                          veg.season === "cool" ? "border-cool text-cool" : "border-warm text-warm"
                        }`}
                      >
                        {veg.season} season
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="align-top text-sm">
                    {schedule.startIndoors ? (
                      <ScheduleCell window={schedule.startIndoors} />
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="align-top text-sm">
                    <span className="text-xs text-muted-foreground block">
                      {schedule.plantOut.label}
                    </span>
                    <ScheduleCell window={schedule.plantOut} bare />
                  </TableCell>
                  <TableCell className="align-top text-sm">
                    <ScheduleCell window={schedule.harvest} bare />
                  </TableCell>
                  <TableCell className="align-top text-sm">
                    {schedule.fallPlanting ? (
                      <ScheduleCell window={schedule.fallPlanting} />
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
