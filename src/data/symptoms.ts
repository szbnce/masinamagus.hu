/**
 * Tünetválasztó: tünet → valószínű szolgáltatás-terület.
 * A szövegek a hu.arb `symptoms.items.<id>` alatt élnek (label, explain, action);
 * itt csak az útvonal-adat van.
 */
export interface SymptomEntry {
  id: string;
  /** Hová vezet a „Részletek” link */
  href: string;
  /** l10n-kulcs a terület nevéhez */
  areaKey: string;
}

export const symptoms: SymptomEntry[] = [
  { id: 'adblue', href: '/szolgaltatasok/adblue-szoftveres-javitas', areaKey: 'services.adblue.title' },
  { id: 'dpf', href: '/szolgaltatasok/egr-dpf-szoftveres-megoldasok', areaKey: 'services.dpfegr.title' },
  { id: 'limp', href: '/diagnosztika', areaKey: 'symptoms.area_diag' },
  { id: 'checkengine', href: '/diagnosztika', areaKey: 'symptoms.area_diag' },
  { id: 'hotstart', href: '/szolgaltatasok/vag-meleginditas-javitas', areaKey: 'services.vag.title' },
  { id: 'power', href: '/szolgaltatasok/chiptuning-stage-1', areaKey: 'services.stage1.title' },
  { id: 'fuel', href: '/szolgaltatasok/eco-tuning-fogyasztascsokkentes', areaKey: 'services.eco.title' },
  { id: 'coding', href: '/szolgaltatasok/bmw-audi-rejtett-funkciok-kodolas', areaKey: 'services.coding.title' },
  { id: 'nav', href: '/szolgaltatasok/navigacio-terkep-frissites', areaKey: 'services.nav.title' },
];
