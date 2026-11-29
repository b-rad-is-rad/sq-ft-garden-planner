import Link from "next/link";
import { getBeds, getAllSections, getSettings } from "@/lib/actions";
import { aggregatePlantList, getPlantedVegetables } from "@/lib/plant-list";
import { getVegetableSchedule, formatFrostDate } from "@/lib/schedule";
import { PrintBedGrid } from "@/components/garden/print-bed-grid";
import { PrintButton } from "@/components/garden/print-button";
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
import { ArrowLeft } from "lucide-react";

export default async function PrintPage() {
  const [beds, sections, settings] = await Promise.all([
    getBeds(),
    getAllSections(),
    getSettings(),
  ]);

  const plantList = aggregatePlantList(sections);
  const totalPlants = plantList.reduce((sum, r) => sum + r.plants, 0);
  const veggies = getPlantedVegetables(sections);
  const today = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-col gap-10 pb-16">
      <div className="flex items-center justify-between print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Back to garden
        </Link>
        <PrintButton />
      </div>

      <div className="border-b border-border pb-4">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">Garden Plan</h1>
        <p className="text-muted-foreground mt-1 font-mono text-sm">Printed {today}</p>
      </div>

      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-2xl font-semibold">Bed Layouts</h2>
        {beds.length === 0 ? (
          <p className="text-muted-foreground">No beds yet.</p>
        ) : (
          <div className="flex flex-wrap gap-x-10 gap-y-8">
            {beds.map((bed) => (
              <div key={bed.id} className="flex flex-col gap-2 break-inside-avoid">
                <h3 className="font-heading text-lg font-semibold">{bed.name}</h3>
                <PrintBedGrid sections={bed.sections} />
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-4 break-before-page break-inside-avoid">
        <h2 className="font-heading text-2xl font-semibold">Plant List</h2>
        {plantList.length === 0 ? (
          <p className="text-muted-foreground">Nothing planted yet.</p>
        ) : (
          <>
            <p className="font-mono text-sm text-muted-foreground">
              {plantList.length} varieties · {totalPlants} plants total
            </p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vegetable</TableHead>
                  <TableHead>Season</TableHead>
                  <TableHead>Squares planted</TableHead>
                  <TableHead>Plants expected</TableHead>
                  <TableHead>Beds</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {plantList.map((row) => (
                  <TableRow key={row.name}>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={row.season === "cool" ? "border-cool text-cool" : "border-warm text-warm"}
                      >
                        {row.season} season
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono">{row.squareFeet} sq ft</TableCell>
                    <TableCell className="font-mono font-semibold">{row.plants}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {Array.from(row.beds).join(", ")}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </>
        )}
      </section>

      <section className="flex flex-col gap-4 break-before-page break-inside-avoid">
        <h2 className="font-heading text-2xl font-semibold">Planting Schedule</h2>
        {(settings.lastFrostDate || settings.firstFrostDate) && (
          <p className="font-mono text-sm text-muted-foreground">
            {settings.lastFrostDate && `Last frost: ${formatFrostDate(settings.lastFrostDate)}`}
            {settings.lastFrostDate && settings.firstFrostDate && " · "}
            {settings.firstFrostDate && `First frost: ${formatFrostDate(settings.firstFrostDate)}`}
          </p>
        )}
        {veggies.length === 0 ? (
          <p className="text-muted-foreground">No schedule yet.</p>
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
                const schedule = getVegetableSchedule(veg, settings.lastFrostDate, settings.firstFrostDate);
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
                      <span className="text-xs text-muted-foreground block">{schedule.plantOut.label}</span>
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
      </section>
    </div>
  );
}
