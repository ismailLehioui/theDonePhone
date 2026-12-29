/**
 * Brand identity: single source for the shop's name, contacts and social links. See docs/design.md.
 * Logo: src/assets/brand/logo.png, favicon: src/app/favicon.ico, colours: src/styles/theme.ts.
 */
export const BRAND = {
    name: 'The Don Phone',
    /** Shown in the collapsed dashboard sidebar. */
    monogram: 'DP',
    area: 'Sahloul',
    city: 'Sahloul, Sousse',
    phone: '52 548 570',
    phoneIntl: '+216 52 548 570',
    phoneLink: 'tel:+21652548570',
    /** International format, digits only (wa.me links). */
    whatsapp: '21652548570',
    facebook: 'https://www.facebook.com/DONETECHSAHLOUL',
    instagram: 'https://www.instagram.com/done_tech_sahloull/',
} as const;
