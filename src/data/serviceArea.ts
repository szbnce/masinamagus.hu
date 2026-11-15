/**
 * Vonzáskörzet (honnan jönnek az ügyfelek) — NEM kiszállási terület: egyetlen műhely van,
 * Kétbodonyban, az autót ide kell hozni. Nem UI-szöveg: schema.org-értékek.
 *
 * Ellenőrzött források: hu.wikipedia.org (Kétbodony, Rétsági járás: Nógrád vármegye,
 * Rétsági járás), OpenStreetMap Nominatim (Kétbodony, 2655).
 */
export interface AreaItem {
  type: 'AdministrativeArea' | 'City' | 'Place';
  name: string;
}

export const serviceArea: AreaItem[] = [
  { type: 'AdministrativeArea', name: 'Rétsági járás' },
  { type: 'AdministrativeArea', name: 'Nógrád vármegye' },
  { type: 'Place', name: 'Nyugat-Nógrád' },
  { type: 'AdministrativeArea', name: 'Váci járás' },
  { type: 'City', name: 'Rétság' },
  { type: 'City', name: 'Romhány' },
  { type: 'City', name: 'Diósjenő' },
  { type: 'City', name: 'Nagyoroszi' },
  { type: 'City', name: 'Balassagyarmat' },
  { type: 'City', name: 'Vác' },
  { type: 'City', name: 'Szob' },
  { type: 'City', name: 'Nagymaros' },
];

/**
 * Kétbodony település-középpont (Wikipedia: 47.93895 N, 19.28688 E; OSM Nominatim:
 * 47.93544, 19.28494). NEM a Rákóczi út 36. házszám pontos koordinátája — az nincs ellenőrizve.
 */
export const workshopGeo = { latitude: 47.93895, longitude: 19.28688 } as const;
export const workshopRegion = 'Nógrád vármegye';
