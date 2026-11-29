// Square Foot Gardening dot-layout math: given a vegetable's per-square-foot
// spacing and a section's dimensions (in feet), compute where each plant dot
// should render (as 0-100% coordinates within the section).

/** Per-foot dot grid dimensions for standard SFG densities (1, 2, 4, 8, 9, 16). */
function perFootGrid(n: number): { cols: number; rows: number } {
  switch (n) {
    case 1:
      return { cols: 1, rows: 1 };
    case 2:
      return { cols: 2, rows: 1 };
    case 4:
      return { cols: 2, rows: 2 };
    case 8:
      return { cols: 2, rows: 4 };
    case 9:
      return { cols: 3, rows: 3 };
    case 16:
      return { cols: 4, rows: 4 };
    default: {
      const cols = Math.ceil(Math.sqrt(n));
      return { cols, rows: Math.ceil(n / cols) };
    }
  }
}

export interface DotPosition {
  xPct: number;
  yPct: number;
}

/**
 * Returns dot positions (percent of section width/height) for a section of
 * the given size planted with a vegetable of the given per-square-foot count.
 *
 * perSquareFoot >= 1: tiles the standard per-foot grid across every 1x1 foot
 * cell of the section (e.g. 4/sqft in a 2x2 section = four 2x2 blocks).
 *
 * perSquareFoot < 1: the plant needs multiple squares (vining crops), so the
 * total plant count for the section is spread evenly across the whole area.
 */
export function getDotPositions(
  perSquareFoot: number,
  widthFt: number,
  heightFt: number,
  layoutOverride?: { cols: number; rows: number }
): DotPosition[] {
  if (perSquareFoot >= 1) {
    const { cols, rows } = layoutOverride ?? perFootGrid(Math.round(perSquareFoot));
    const positions: DotPosition[] = [];
    for (let fy = 0; fy < heightFt; fy++) {
      for (let fx = 0; fx < widthFt; fx++) {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            positions.push({
              xPct: ((fx + (c + 0.5) / cols) / widthFt) * 100,
              yPct: ((fy + (r + 0.5) / rows) / heightFt) * 100,
            });
          }
        }
      }
    }
    return positions;
  }

  const totalPlants = Math.max(1, Math.round(perSquareFoot * widthFt * heightFt));
  const cols = Math.ceil(Math.sqrt(totalPlants));
  const rows = Math.ceil(totalPlants / cols);
  const positions: DotPosition[] = [];
  for (let i = 0; i < totalPlants; i++) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    positions.push({
      xPct: ((c + 0.5) / cols) * 100,
      yPct: ((r + 0.5) / rows) * 100,
    });
  }
  return positions;
}

/** Total plant count a section of this size will hold for the vegetable. */
export function getPlantCount(perSquareFoot: number, widthFt: number, heightFt: number): number {
  return Math.max(1, Math.round(perSquareFoot * widthFt * heightFt));
}

/** Minimum square footage a single plant of this vegetable needs (>= 1 for anything that fits within one square). */
export function getMinimumSquareFeet(perSquareFoot: number): number {
  return perSquareFoot < 1 ? Math.round(1 / perSquareFoot) : 1;
}

/** Whether a section is too small to fit even one plant of this vegetable at proper spacing. */
export function isUndersized(perSquareFoot: number, widthFt: number, heightFt: number): boolean {
  return perSquareFoot < 1 && widthFt * heightFt < 1 / perSquareFoot;
}
