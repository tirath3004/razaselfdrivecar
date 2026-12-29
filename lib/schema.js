import { SITE_NAME, SITE_URL } from './site';
import { getVehiclePrice } from '../data/vehicles';

export function breadcrumbSchema(path, label) {
  const homeUrl = new URL('/', SITE_URL).toString();
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: homeUrl,
    },
  ];

  if (path !== '/') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: label,
      item: new URL(path, SITE_URL).toString(),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items,
  };
}

export function vehicleListSchema(vehicles, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: vehicles.map((vehicle, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: vehicle.name,
        description: `${vehicle.name} for rental in Goa. Listed starting price is per day.`,
        image: new URL(vehicle.image.src, SITE_URL).toString(),
        url: new URL(path, SITE_URL).toString(),
        offers: {
          '@type': 'Offer',
          url: new URL(path, SITE_URL).toString(),
          price: getVehiclePrice(vehicle),
          priceCurrency: 'INR',
          description: 'Displayed starting rental price per day.',
          seller: {
            '@type': 'AutoRental',
            name: SITE_NAME,
          },
        },
      },
    })),
  };
}
