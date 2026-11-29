// Reference data for the Square Foot Gardening method (per Mel Bartholomew's
// spacing chart and standard companion timing guidance). This is static
// domain data, not user data, so it lives in code rather than the database.

export type Season = "cool" | "warm";
export type SowMethod = "direct" | "transplant" | "either";

export interface Vegetable {
  key: string;
  name: string;
  /** Plants per square foot. Values below 1 mean the plant needs multiple
   * squares (e.g. 0.5 = 1 plant per 2 squares, a vining crop). */
  perSquareFoot: number;
  /** Overrides the default near-square per-foot dot grid (e.g. a vertical
   * line for trellised crops planted along one edge). */
  dotLayout?: { cols: number; rows: number };
  season: Season;
  sow: SowMethod;
  /** Weeks before the last frost to start seeds indoors (transplant crops). */
  startIndoorsWeeksBeforeLastFrost?: number;
  /** Weeks relative to last frost to move into the garden (transplant) or
   * direct sow. Negative = before last frost, positive = after. */
  plantOutWeeksRelativeToLastFrost: number;
  daysToMaturityMin: number;
  daysToMaturityMax: number;
  /** Whether a fall crop is commonly planted, and how many weeks before the
   * first fall frost the seed/transplant needs to go in. */
  fallPlanting?: { weeksBeforeFirstFrost: number };
  notes?: string;
}

export const VEGETABLES: Vegetable[] = [
  { key: "tomato", name: "Tomato", perSquareFoot: 1 / 8, season: "warm", sow: "transplant", startIndoorsWeeksBeforeLastFrost: 6, plantOutWeeksRelativeToLastFrost: 1, daysToMaturityMin: 60, daysToMaturityMax: 85, notes: "1 plant per 8 sq ft; cage or stake for support." },
  { key: "pepper", name: "Pepper", perSquareFoot: 1 / 4, season: "warm", sow: "transplant", startIndoorsWeeksBeforeLastFrost: 8, plantOutWeeksRelativeToLastFrost: 2, daysToMaturityMin: 60, daysToMaturityMax: 90, notes: "1 plant per 4 sq ft." },
  { key: "eggplant", name: "Eggplant", perSquareFoot: 1, season: "warm", sow: "transplant", startIndoorsWeeksBeforeLastFrost: 8, plantOutWeeksRelativeToLastFrost: 2, daysToMaturityMin: 55, daysToMaturityMax: 80 },
  { key: "broccoli", name: "Broccoli", perSquareFoot: 1, season: "cool", sow: "transplant", startIndoorsWeeksBeforeLastFrost: 6, plantOutWeeksRelativeToLastFrost: -2, daysToMaturityMin: 50, daysToMaturityMax: 70, fallPlanting: { weeksBeforeFirstFrost: 12 } },
  { key: "cauliflower", name: "Cauliflower", perSquareFoot: 1, season: "cool", sow: "transplant", startIndoorsWeeksBeforeLastFrost: 6, plantOutWeeksRelativeToLastFrost: -2, daysToMaturityMin: 55, daysToMaturityMax: 75, fallPlanting: { weeksBeforeFirstFrost: 12 } },
  { key: "cabbage", name: "Cabbage", perSquareFoot: 1, season: "cool", sow: "transplant", startIndoorsWeeksBeforeLastFrost: 6, plantOutWeeksRelativeToLastFrost: -3, daysToMaturityMin: 60, daysToMaturityMax: 100, fallPlanting: { weeksBeforeFirstFrost: 12 } },
  { key: "brussels-sprouts", name: "Brussels Sprouts", perSquareFoot: 1, season: "cool", sow: "transplant", startIndoorsWeeksBeforeLastFrost: 6, plantOutWeeksRelativeToLastFrost: -2, daysToMaturityMin: 80, daysToMaturityMax: 100, fallPlanting: { weeksBeforeFirstFrost: 16 } },
  { key: "kohlrabi", name: "Kohlrabi", perSquareFoot: 9, season: "cool", sow: "either", startIndoorsWeeksBeforeLastFrost: 6, plantOutWeeksRelativeToLastFrost: -3, daysToMaturityMin: 45, daysToMaturityMax: 60, fallPlanting: { weeksBeforeFirstFrost: 10 } },
  { key: "collards", name: "Collards", perSquareFoot: 1, season: "cool", sow: "either", startIndoorsWeeksBeforeLastFrost: 6, plantOutWeeksRelativeToLastFrost: -3, daysToMaturityMin: 55, daysToMaturityMax: 75, fallPlanting: { weeksBeforeFirstFrost: 10 } },
  { key: "potato", name: "Potato", perSquareFoot: 1, season: "cool", sow: "direct", plantOutWeeksRelativeToLastFrost: -2, daysToMaturityMin: 70, daysToMaturityMax: 120 },
  { key: "okra", name: "Okra", perSquareFoot: 1, season: "warm", sow: "either", startIndoorsWeeksBeforeLastFrost: 4, plantOutWeeksRelativeToLastFrost: 2, daysToMaturityMin: 55, daysToMaturityMax: 65 },
  { key: "corn", name: "Corn", perSquareFoot: 4, season: "warm", sow: "direct", plantOutWeeksRelativeToLastFrost: 1, daysToMaturityMin: 60, daysToMaturityMax: 100, notes: "Plant in blocks, not rows, for pollination." },

  { key: "bush-beans", name: "Bush Beans", perSquareFoot: 9, season: "warm", sow: "direct", plantOutWeeksRelativeToLastFrost: 1, daysToMaturityMin: 50, daysToMaturityMax: 60, fallPlanting: { weeksBeforeFirstFrost: 9 } },
  { key: "beets", name: "Beets", perSquareFoot: 9, season: "cool", sow: "direct", plantOutWeeksRelativeToLastFrost: -3, daysToMaturityMin: 50, daysToMaturityMax: 65, fallPlanting: { weeksBeforeFirstFrost: 8 } },
  { key: "turnips", name: "Turnips", perSquareFoot: 9, season: "cool", sow: "direct", plantOutWeeksRelativeToLastFrost: -3, daysToMaturityMin: 40, daysToMaturityMax: 60, fallPlanting: { weeksBeforeFirstFrost: 8 } },
  { key: "spinach", name: "Spinach", perSquareFoot: 9, season: "cool", sow: "direct", plantOutWeeksRelativeToLastFrost: -4, daysToMaturityMin: 37, daysToMaturityMax: 50, fallPlanting: { weeksBeforeFirstFrost: 6 } },
  { key: "peas", name: "Peas", perSquareFoot: 4, dotLayout: { cols: 4, rows: 1 }, season: "cool", sow: "direct", plantOutWeeksRelativeToLastFrost: -4, daysToMaturityMin: 55, daysToMaturityMax: 70, fallPlanting: { weeksBeforeFirstFrost: 10 }, notes: "Trellis recommended." },

  { key: "lettuce", name: "Lettuce", perSquareFoot: 4, season: "cool", sow: "either", startIndoorsWeeksBeforeLastFrost: 4, plantOutWeeksRelativeToLastFrost: -2, daysToMaturityMin: 45, daysToMaturityMax: 55, fallPlanting: { weeksBeforeFirstFrost: 6 } },
  { key: "swiss-chard", name: "Swiss Chard", perSquareFoot: 4, season: "cool", sow: "direct", plantOutWeeksRelativeToLastFrost: -1, daysToMaturityMin: 50, daysToMaturityMax: 60, fallPlanting: { weeksBeforeFirstFrost: 8 } },
  { key: "parsley", name: "Parsley", perSquareFoot: 4, season: "cool", sow: "either", startIndoorsWeeksBeforeLastFrost: 8, plantOutWeeksRelativeToLastFrost: -1, daysToMaturityMin: 70, daysToMaturityMax: 90 },
  { key: "basil", name: "Basil", perSquareFoot: 4, season: "warm", sow: "transplant", startIndoorsWeeksBeforeLastFrost: 6, plantOutWeeksRelativeToLastFrost: 2, daysToMaturityMin: 55, daysToMaturityMax: 70 },
  { key: "oregano", name: "Oregano", perSquareFoot: 4, season: "warm", sow: "transplant", startIndoorsWeeksBeforeLastFrost: 8, plantOutWeeksRelativeToLastFrost: 1, daysToMaturityMin: 80, daysToMaturityMax: 90, notes: "Perennial — plant once, harvest for years." },
  { key: "sage", name: "Sage", perSquareFoot: 1, season: "warm", sow: "transplant", startIndoorsWeeksBeforeLastFrost: 8, plantOutWeeksRelativeToLastFrost: 1, daysToMaturityMin: 75, daysToMaturityMax: 90, notes: "Perennial — plant once, harvest for years." },
  { key: "marigold", name: "Marigold", perSquareFoot: 1, season: "warm", sow: "either", startIndoorsWeeksBeforeLastFrost: 6, plantOutWeeksRelativeToLastFrost: 1, daysToMaturityMin: 45, daysToMaturityMax: 55 },
  { key: "bok-choy", name: "Bok Choy", perSquareFoot: 4, season: "cool", sow: "either", startIndoorsWeeksBeforeLastFrost: 5, plantOutWeeksRelativeToLastFrost: -2, daysToMaturityMin: 45, daysToMaturityMax: 55, fallPlanting: { weeksBeforeFirstFrost: 8 } },
  { key: "kale", name: "Kale", perSquareFoot: 1, season: "cool", sow: "either", startIndoorsWeeksBeforeLastFrost: 6, plantOutWeeksRelativeToLastFrost: -3, daysToMaturityMin: 50, daysToMaturityMax: 65, fallPlanting: { weeksBeforeFirstFrost: 8 } },

  { key: "carrots", name: "Carrots", perSquareFoot: 9, season: "cool", sow: "direct", plantOutWeeksRelativeToLastFrost: -3, daysToMaturityMin: 60, daysToMaturityMax: 80, fallPlanting: { weeksBeforeFirstFrost: 10 } },
  { key: "radishes", name: "Radishes", perSquareFoot: 16, season: "cool", sow: "direct", plantOutWeeksRelativeToLastFrost: -4, daysToMaturityMin: 22, daysToMaturityMax: 30, fallPlanting: { weeksBeforeFirstFrost: 5 } },
  { key: "onions", name: "Onions", perSquareFoot: 16, season: "cool", sow: "either", startIndoorsWeeksBeforeLastFrost: 10, plantOutWeeksRelativeToLastFrost: -4, daysToMaturityMin: 90, daysToMaturityMax: 120 },
  { key: "garlic", name: "Garlic", perSquareFoot: 4, season: "cool", sow: "direct", plantOutWeeksRelativeToLastFrost: -26, daysToMaturityMin: 240, daysToMaturityMax: 270, notes: "Plant cloves in fall for a summer harvest, about 6\" apart." },
  { key: "scallions", name: "Scallions", perSquareFoot: 16, season: "cool", sow: "direct", plantOutWeeksRelativeToLastFrost: -4, daysToMaturityMin: 60, daysToMaturityMax: 80, fallPlanting: { weeksBeforeFirstFrost: 8 } },

  { key: "cucumber", name: "Cucumber", perSquareFoot: 2, season: "warm", sow: "either", startIndoorsWeeksBeforeLastFrost: 3, plantOutWeeksRelativeToLastFrost: 2, daysToMaturityMin: 50, daysToMaturityMax: 65, notes: "Trellised — 2 per square growing up a support." },
  { key: "pole-beans", name: "Pole Beans", perSquareFoot: 4, dotLayout: { cols: 1, rows: 4 }, season: "warm", sow: "direct", plantOutWeeksRelativeToLastFrost: 1, daysToMaturityMin: 55, daysToMaturityMax: 70, notes: "Trellised — planted in a line up the support, not spread across the square." },
  { key: "summer-squash", name: "Summer Squash / Zucchini", perSquareFoot: 1 / 12, season: "warm", sow: "either", startIndoorsWeeksBeforeLastFrost: 3, plantOutWeeksRelativeToLastFrost: 2, daysToMaturityMin: 45, daysToMaturityMax: 60, notes: "1 plant per 12 sq ft; train the bush to sprawl off the bed's edge to save space." },
  { key: "melon", name: "Melon (Cantaloupe)", perSquareFoot: 0.5, season: "warm", sow: "transplant", startIndoorsWeeksBeforeLastFrost: 4, plantOutWeeksRelativeToLastFrost: 2, daysToMaturityMin: 70, daysToMaturityMax: 90, notes: "1 plant per 2 squares; trellis with fruit slings." },
  { key: "winter-squash", name: "Winter Squash / Pumpkin", perSquareFoot: 0.25, season: "warm", sow: "either", startIndoorsWeeksBeforeLastFrost: 3, plantOutWeeksRelativeToLastFrost: 2, daysToMaturityMin: 80, daysToMaturityMax: 110, notes: "1 plant per 4 squares; give it room or a heavy-duty trellis." },
  { key: "watermelon", name: "Watermelon", perSquareFoot: 0.25, season: "warm", sow: "transplant", startIndoorsWeeksBeforeLastFrost: 4, plantOutWeeksRelativeToLastFrost: 2, daysToMaturityMin: 70, daysToMaturityMax: 90, notes: "1 plant per 4 squares." },

  { key: "strawberry", name: "Strawberry", perSquareFoot: 4, season: "cool", sow: "transplant", plantOutWeeksRelativeToLastFrost: -2, daysToMaturityMin: 90, daysToMaturityMax: 365, notes: "Perennial — matures fully in year two." },
];

export const VEGETABLE_MAP: Record<string, Vegetable> = Object.fromEntries(
  VEGETABLES.map((v) => [v.key, v])
);

export function getVegetable(key: string | null | undefined): Vegetable | undefined {
  if (!key) return undefined;
  return VEGETABLE_MAP[key];
}
