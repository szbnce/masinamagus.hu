/**
 * Kapcsolati adatok egy helyen (nem UI-szöveg: href-ek és schema-értékek).
 * A megjelenített szöveg az l10n-ben él (footer.phone, footer.email).
 */
export const contact = {
  /** tel: linkhez */
  telHref: 'tel:+36202468226',
  /** schema.org telephone */
  telSchema: '+36-20-246-8226',
  email: 'info@masinamagus.hu',
  mailtoHref: 'mailto:info@masinamagus.hu',
} as const;

/** SMS-link előtöltött szöveggel (iOS-en és Androidon is működő `?&body=` forma). */
export const smsHref = (body: string): string =>
  `sms:+36202468226?&body=${encodeURIComponent(body)}`;

/** Műhely címe a térképes linkekhez (nem UI-szöveg). */
export const workshopAddress = '2655 Kétbodony, Rákóczi út 36.';

export const mapsDestinationHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(workshopAddress)}`;

export const mapsRouteBase = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(workshopAddress)}`;
