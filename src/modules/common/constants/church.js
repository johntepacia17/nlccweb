// Single source of truth for church facts, taken from the church's Facebook page.
const address = '#07 Holy Family Compound, A.S. Fortuna St, Bakilid, Mandaue City, Cebu 6014';

export const CHURCH = {
  name: 'New Life Community Church',
  city: 'Mandaue City, Cebu',
  founded: 1996,
  affiliation: 'Conservative Baptist Association in the Philippines (CBAP)',
  service: { label: 'Sunday Worship Service', time: '9:30 – 11:00 AM' },
  address,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(address)}&z=17&output=embed`,
  facebookUrl: 'https://www.facebook.com/NLCC.96/',
};
