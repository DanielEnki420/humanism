// Anteil religiös Ungebundener je Land (Reihenfolge = data.regions), gerundet.
// Quelle: Pew Research Center, „How the Global Religious Landscape Changed, 2010–2020"
// (Juni 2025). China nach neuer Methodik (CGSS 2018).
export const DATA_BY_YEAR: Record<2010 | 2020, number[]> = {
  2010: [87, 69, 46, 32, 17, 23],
  2020: [90, 73, 54, 36, 30, 24],
};
export const DATA_YEARS = [2010, 2020] as const;
