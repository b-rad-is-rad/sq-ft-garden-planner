import { getBeds } from "@/lib/actions";
import { BedCard } from "@/components/garden/bed-card";
import { AddBedButton } from "@/components/garden/add-bed-button";

export default async function Home() {
  const beds = await getBeds();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight">Your garden</h1>
          <p className="text-muted-foreground mt-1 max-w-prose">
            Each bed is a 4×4 foot box. Click a square to plant it, or combine
            squares to plant something bigger.
          </p>
        </div>
        <AddBedButton />
      </div>

      {beds.length === 0 ? (
        <div className="rounded-lg border-2 border-dashed border-border p-12 text-center">
          <p className="font-heading text-xl mb-2">No beds yet</p>
          <p className="text-muted-foreground mb-4">
            Add your first 4×4 bed to start planning.
          </p>
          <AddBedButton />
        </div>
      ) : (
        <div className="flex flex-wrap items-start gap-x-12 gap-y-10">
          {beds.map((bed) => (
            <BedCard key={bed.id} bed={bed} />
          ))}
        </div>
      )}
    </div>
  );
}
