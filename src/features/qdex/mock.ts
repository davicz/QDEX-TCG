export type QdexCard = {
  id: number;
  name: string;
  set: string;
  number?: string;
  rarity: string;
  price?: number;
  change?: number;
  quantity: number;
  condition?: string;
  paid?: number;
  favorite?: boolean;
};

export const cards: QdexCard[] = [
  { id: 1, name: "Mega Charizard X ex", set: "Ascended Heroes", number: "201/205", rarity: "Special Illustration Rare", price: 1860.4, change: 2.3, quantity: 1, condition: "NM", paid: 1500, favorite: true },
  { id: 2, name: "Mega Gengar ex", set: "Ascended Heroes", number: "284/205", rarity: "Special Illustration Rare", price: 1082.56, change: -4.9, quantity: 0, favorite: true },
  { id: 3, name: "Pikachu ex", set: "Ascended Heroes", number: "276/205", rarity: "Special Illustration Rare", price: 1070.24, change: -4.4, quantity: 0 },
  { id: 4, name: "Mega Dragonite ex", set: "Ascended Heroes", number: "290/205", rarity: "Special Illustration Rare", price: 695.71, change: -1.6, quantity: 0 },
  { id: 5, name: "Mega Gardevoir ex", set: "Ascended Heroes", number: "258/205", rarity: "Special Illustration Rare", price: 842.15, change: -1.8, quantity: 2, condition: "LP", paid: 900 },
  { id: 6, name: "Umbreon ex", set: "Celebrations 2024", number: "161/165", rarity: "Special Illustration Rare", price: 2140, change: 1.1, quantity: 1, condition: "NM", paid: 1950, favorite: true },
  { id: 7, name: "Charizard ex Ultra Premium Collection", set: "Celebrations", rarity: "Miscellaneous", price: 1210.9, change: -0.5, quantity: 0 },
  { id: 8, name: "Mew ex Elite Trainer Box", set: "Pokémon Center", rarity: "Miscellaneous", price: 425.97, change: -2.3, quantity: 0 },
  { id: 9, name: "Rayquaza VMAX", set: "Evolving Skies", number: "218/203", rarity: "Special Illustration Rare", price: 3120, change: 5.8, quantity: 1, condition: "NM", paid: 2600, favorite: true },
];

export const socialProfiles = [
  { name: "Rafael", initials: "RA" }, { name: "Bia", initials: "BI" }, { name: "Lucas", initials: "LU" }, { name: "Ana", initials: "AN" }, { name: "Diego", initials: "DI" },
];

export const socialFeed = [
  { id: 1, name: "Rafael M.", handle: "@rafacharizard", action: "adicionou Mega Charizard X ex à coleção", time: "2h", initials: "RM" },
  { id: 2, name: "Bia Souza", handle: "@biatcg", action: "atingiu R$ 50.000 em coleção", time: "5h", initials: "BS" },
  { id: 3, name: "Lucas Prado", handle: "@lprado", action: "completou o set Celebrations", time: "1d", initials: "LP" },
  { id: 4, name: "Ana Kimura", handle: "@anakimura", action: "favoritou Umbreon ex", time: "2d", initials: "AK" },
];

export const showcases = [
  { id: 1, title: "Vault de Charizards", author: "Rafael M." },
  { id: 2, title: "Coleção Celebrations completa", author: "Lucas Prado" },
  { id: 3, title: "Alt arts favoritas", author: "Ana Kimura" },
  { id: 4, title: "Grails PSA 10", author: "Bia Souza" },
];
