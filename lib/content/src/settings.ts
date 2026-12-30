import type { SiteSettings } from './types';

export const DEFAULT_SETTINGS: SiteSettings = {
  contactEmail: '',
  phone: '',
  address: '',
  linkedinUrl: '',
  bookingUrl: '',
  founderPhotoUrl: '',
  keyFigures: [
    { value: 25, prefix: '+ de ', suffix: ' ans', label: "d'expérience en Data et transformation" },
    { value: 15, prefix: '+ de ', suffix: ' M€', label: "d'économies récurrentes annuelles" },
    { value: 50, prefix: '', suffix: '', label: 'experts Data & IA managés' },
    { value: 9, prefix: '', suffix: '', label: 'sites industriels intégrés' },
    { value: 40, prefix: '+ de ', suffix: '', label: "cas d'usage IA cartographiés" },
    { value: 1500, prefix: '+ de ', suffix: '', label: 'utilisateurs accompagnés dans la culture Data' },
  ],
  legal: {
    companyName: '', legalForm: '', capital: '', siren: '', siret: '', vatNumber: '',
    headOffice: '', publicationDirector: '', publicationContact: '', hostingProvider: 'Hostinger International Ltd.', hostingAddress: '61 Lordou Vironos Street, 6023 Larnaca, Chypre',
  },
  retentionMonths: 36,
};
