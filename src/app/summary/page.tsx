import { getAllSections } from "@/lib/actions";
import { aggregatePlantList } from "@/lib/plant-list";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function SummaryPage() {
  const sections = await getAllSections();
  const sorted = aggregatePlantList(sections);
  const totalPlants = sorted.reduce((sum, r) => sum + r.plants, 0);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-3xl font-semibold tracking-tight">Plant list</h1>
        <p className="text-muted-foreground mt-1">
          Everything you&rsquo;ve planted, tallied across every bed.
        </p>
      </div>

      {sorted.length === 0 ? (
        <div className="rounded-lg border-2 border-dashed border-border p-12 text-center">
          <p className="font-heading text-xl mb-2">Nothing planted yet</p>
          <p className="text-muted-foreground">
            Head to the garden and assign vegetables to a few squares.
          </p>
        </div>
      ) : (
        <>
          <div className="flex gap-6 font-mono text-sm text-muted-foreground">
            <span>
              <strong className="text-foreground text-base">{sorted.length}</strong> varieties
            </span>
            <span>
              <strong className="text-foreground text-base">{totalPlants}</strong> plants total
            </span>
          </div>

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
              {sorted.map((row) => (
                <TableRow key={row.name}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        row.season === "cool"
                          ? "border-cool text-cool"
                          : "border-warm text-warm"
                      }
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
    </div>
  );
}
