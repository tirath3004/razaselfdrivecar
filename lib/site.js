import { allServiceAreas } from '../data/serviceAreas';

export const SITE_NAME = 'Raza Selfdrive Car Rental Goa';
export const SITE_URL = 'https://razaselfdrivecar.com';
export const BUSINESS = {
  name: SITE_NAME,
  location: 'Shop No. A3, Supreme Green Mist, Ravora, Navelim, Salcete, South Goa, Goa – 403707, India',
  serviceAreas: allServiceAreas(),
  phone: '+917875218503',
  whatsapp: '917875218503',
  phones: ['+917875218503', '+918177878503'],
  email: null,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shop No. A3, Supreme Green Mist, Ravora',
    addressLocality: 'Navelim',
    addressRegion: 'Goa',
    postalCode: '403707',
    addressCountry: 'IN',
  },
  openingHours: {
    opens: '08:00',
    closes: '22:00',
  },
};
