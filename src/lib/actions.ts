"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "./db";

const BED_SIZE = 4;

export async function getBeds() {
  return prisma.bed.findMany({
    orderBy: { order: "asc" },
    include: { sections: true },
  });
}

export async function getBed(id: string) {
  return prisma.bed.findUnique({
    where: { id },
    include: { sections: true },
  });
}

export async function createBed(name?: string) {
  const maxOrder = await prisma.bed.aggregate({ _max: { order: true } });
  const order = (maxOrder._max.order ?? -1) + 1;
  const count = await prisma.bed.count();

  const sections = [];
  for (let row = 0; row < BED_SIZE; row++) {
    for (let col = 0; col < BED_SIZE; col++) {
      sections.push({ row, col, width: 1, height: 1 });
    }
  }

  const bed = await prisma.bed.create({
    data: {
      name: name?.trim() || `Bed ${count + 1}`,
      order,
      sections: { create: sections },
    },
  });

  revalidatePath("/");
  return bed;
}

export async function renameBed(bedId: string, name: string) {
  await prisma.bed.update({ where: { id: bedId }, data: { name } });
  revalidatePath("/");
  revalidatePath(`/beds/${bedId}`);
}

export async function deleteBed(bedId: string) {
  await prisma.bed.delete({ where: { id: bedId } });
  revalidatePath("/");
}

/**
 * Merge a set of sections belonging to the same bed into one section.
 * The selected sections' combined cells must form a solid, gapless
 * rectangle, otherwise the merge is rejected.
 */
export async function combineSections(bedId: string, sectionIds: string[]) {
  const sections = await prisma.section.findMany({
    where: { id: { in: sectionIds }, bedId },
  });
  if (sections.length !== sectionIds.length) {
    throw new Error("Section not found");
  }
  if (sections.length < 2) {
    throw new Error("Select at least two sections to combine");
  }

  const cells = new Set<string>();
  let minRow = Infinity,
    minCol = Infinity,
    maxRow = -Infinity,
    maxCol = -Infinity;
  let cellCount = 0;

  for (const s of sections) {
    for (let r = s.row; r < s.row + s.height; r++) {
      for (let c = s.col; c < s.col + s.width; c++) {
        cells.add(`${r},${c}`);
        cellCount++;
        minRow = Math.min(minRow, r);
        minCol = Math.min(minCol, c);
        maxRow = Math.max(maxRow, r);
        maxCol = Math.max(maxCol, c);
      }
    }
  }

  const width = maxCol - minCol + 1;
  const height = maxRow - minRow + 1;

  if (cellCount !== width * height || cellCount !== cells.size) {
    throw new Error("Selected sections must form a solid rectangle");
  }
  for (let r = minRow; r <= maxRow; r++) {
    for (let c = minCol; c <= maxCol; c++) {
      if (!cells.has(`${r},${c}`)) {
        throw new Error("Selected sections must form a solid rectangle");
      }
    }
  }

  await prisma.$transaction([
    prisma.section.deleteMany({ where: { id: { in: sectionIds } } }),
    prisma.section.create({
      data: { bedId, row: minRow, col: minCol, width, height },
    }),
  ]);

  revalidatePath(`/beds/${bedId}`);
  revalidatePath("/");
}

/** Split a combined section back into its individual 1x1 foot cells. */
export async function splitSection(sectionId: string) {
  const section = await prisma.section.findUniqueOrThrow({ where: { id: sectionId } });

  const newCells = [];
  for (let r = section.row; r < section.row + section.height; r++) {
    for (let c = section.col; c < section.col + section.width; c++) {
      newCells.push({ bedId: section.bedId, row: r, col: c, width: 1, height: 1 });
    }
  }

  await prisma.$transaction([
    prisma.section.delete({ where: { id: sectionId } }),
    prisma.section.createMany({ data: newCells }),
  ]);

  revalidatePath(`/beds/${section.bedId}`);
  revalidatePath("/");
}

export async function setSectionVegetable(
  sectionId: string,
  vegetableId: string | null,
  plantedDate?: Date | null
) {
  const section = await prisma.section.update({
    where: { id: sectionId },
    data: { vegetableId, plantedDate: plantedDate ?? null },
  });
  revalidatePath(`/beds/${section.bedId}`);
  revalidatePath("/");
  revalidatePath("/summary");
  revalidatePath("/schedule");
  return section;
}

export async function setSectionNotes(sectionId: string, notes: string) {
  const section = await prisma.section.update({
    where: { id: sectionId },
    data: { notes },
  });
  revalidatePath(`/beds/${section.bedId}`);
}

export async function getSettings() {
  const settings = await prisma.settings.findUnique({ where: { id: "singleton" } });
  return settings ?? { id: "singleton", lastFrostDate: null, firstFrostDate: null };
}

export async function updateSettings(lastFrostDate: Date | null, firstFrostDate: Date | null) {
  await prisma.settings.upsert({
    where: { id: "singleton" },
    create: { id: "singleton", lastFrostDate, firstFrostDate },
    update: { lastFrostDate, firstFrostDate },
  });
  revalidatePath("/schedule");
}

export async function getAllSections() {
  return prisma.section.findMany({
    where: { vegetableId: { not: null } },
    include: { bed: true },
  });
}
