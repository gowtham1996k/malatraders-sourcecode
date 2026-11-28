export type Market = {
  name: string;
  x: number; // percent position on the equirectangular world map
  y: number;
  note: string;
};

// Positions are computed from latitude/longitude on an equirectangular
// projection (0-1000 x 0-500 viewBox), placed as percentages of the map box.
export const MARKETS: Market[] = [
  { name: "China", x: 78.9, y: 30.1, note: "Machinery sourcing partner" },
  { name: "Turkey", x: 59.8, y: 28.3, note: "Textile machinery supply" },
  { name: "United States", x: 23.4, y: 29.4, note: "Export market" },
  { name: "Vietnam", x: 80.1, y: 42.2, note: "Textile machinery supply" },
  { name: "Bangladesh", x: 75.1, y: 36.8, note: "Knitting mill market" },
  { name: "Sri Lanka", x: 72.4, y: 45.6, note: "Knitting mill market" },
  { name: "Egypt", x: 58.6, y: 35.1, note: "Export market" },
];

export const BASE = {
  name: "Tiruppur, India",
  x: 71.5,
  y: 43.8,
  note: "Company headquarters",
};
