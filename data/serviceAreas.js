export const serviceAreas = {
  northGoa: [
    'North Goa',
    'Anjuna',
    'Baga',
    'Calangute',
    'Candolim',
    'Panaji',
  ],
  southGoa: ['South Goa', 'Margao', 'Vasco'],
};

export function allServiceAreas() {
  return [...serviceAreas.northGoa, ...serviceAreas.southGoa];
}

export function slugifyPlace(place) {
  return place
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
