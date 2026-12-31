// Order here is the order of the season picker.
// `months` (1-12) drives automatic mode. Edit them for another region.
export const SEASONS = [
  { id: 'spring', label: 'Spring', world: 'The World of Blossoms', months: [2, 3] },
  { id: 'summer', label: 'Summer', world: 'The World of Sunshine', months: [4, 5] },
  { id: 'monsoon', label: 'Monsoon', world: 'The World of Rain', months: [6, 7, 8, 9] },
  { id: 'winter', label: 'Winter', world: 'The World of Snow', months: [10, 11, 12, 1] },
];

export const SEASON_IDS = SEASONS.map((s) => s.id);

export function seasonForDate(date = new Date()) {
  const month = date.getMonth() + 1;
  return SEASONS.find((s) => s.months.includes(month)).id;
}
