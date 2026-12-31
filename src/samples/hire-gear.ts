// Made-up gear and prices for the hire sample.
export interface Gear { id: string; name: string; note: string; day: number; week: number; types: string[] }
export const gear: Gear[] = [
  { id: 'trailer', name: 'Box trailer', note: '7 x 4 with a cage. Good for moving house or a tip run.', day: 55, week: 220, types: ['Building', 'Garden'] },
  { id: 'generator', name: 'Generator', note: 'Quiet enough for a market stall or campsite.', day: 70, week: 280, types: ['Building', 'Party'] },
  { id: 'washer', name: 'Pressure washer', note: 'Driveways, decks and boats. Hoses included.', day: 60, week: 240, types: ['Garden'] },
  { id: 'mixer', name: 'Cement mixer', note: 'Electric, for paths, posts and small slabs.', day: 50, week: 200, types: ['Building'] },
  { id: 'ladder', name: 'Extension ladder', note: 'Reaches gutters on most two-storey homes.', day: 35, week: 140, types: ['Building', 'Garden'] },
  { id: 'marquee', name: 'Marquee', note: '3 x 6 metres, with walls and pegs.', day: 140, week: 420, types: ['Party'] },
];
/** Whole weeks at the weekly rate. Leftover days never cost more than another week. */
export const costFor = (g: Gear, days: number) => Math.floor(days / 7) * g.week + Math.min((days % 7) * g.day, g.week);
