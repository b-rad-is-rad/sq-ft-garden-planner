import { getVegetable, Vegetable } from "./vegetables";
import { getPlantCount } from "./spacing";
import type { getAllSections } from "./actions";

export interface PlantListRow {
  name: string;
  season: string;
  plants: number;
  squareFeet: number;
  beds: Set<string>;
}

/** Aggregates planted sections into one row per vegetable, sorted by plant count. */
export function aggregatePlantList(
  sections: Awaited<ReturnType<typeof getAllSections>>
): PlantListRow[] {
  const rows = new Map<string, PlantListRow>();

  for (const section of sections) {
    const veg = getVegetable(section.vegetableId);
    if (!veg) continue;
    const plants = getPlantCount(veg.perSquareFoot, section.width, section.height);
    const entry = rows.get(veg.key) ?? {
      name: veg.name,
      season: veg.season,
      plants: 0,
      squareFeet: 0,
      beds: new Set<string>(),
    };
    entry.plants += plants;
    entry.squareFeet += section.width * section.height;
    entry.beds.add(section.bed.name);
    rows.set(veg.key, entry);
  }

  return Array.from(rows.values()).sort((a, b) => b.plants - a.plants);
}

/** Unique vegetables actually planted somewhere, sorted alphabetically. */
export function getPlantedVegetables(
  sections: Awaited<ReturnType<typeof getAllSections>>
): Vegetable[] {
  const keys = new Set<string>();
  for (const s of sections) {
    if (s.vegetableId) keys.add(s.vegetableId);
  }
  return Array.from(keys)
    .map((key) => getVegetable(key))
    .filter((v): v is Vegetable => !!v)
    .sort((a, b) => a.name.localeCompare(b.name));
}
