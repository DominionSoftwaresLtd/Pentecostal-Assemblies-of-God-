// Pentecostal Assemblies of God - Ngungo Assembly (Mbeere District HQ)
// Church Gallery Assets

import galary1 from '../assets/galary 1.jpg';
import galary2 from '../assets/galary 2.jpg';
import galary3 from '../assets/galary 3.jpg';
import galary4 from '../assets/galary 4.jpg';
import galary5 from '../assets/galary 5.jpg';
import galary6 from '../assets/galary 6.jpg';
import galary7 from '../assets/galary 7.jpg';
import galary8 from '../assets/galary 8.jpg';
import galary9 from '../assets/galary 9.jpg';
import galary10 from '../assets/galary 10.jpg';
import galary11 from '../assets/galary 11.jpg';
import galary12 from '../assets/galary 12.jpg';
import galary13 from '../assets/galary 13.jpg';

export const CATEGORIES = [
  'All',
  'Ngungo Assembly (HQ)',
  'Mbeere District Assemblies',
  'Kyuso Circuit',
  'Departments',
  'Worship & Revivals'
];

// Ordered to balance portrait and landscape aspect ratios evenly across a 3-column masonry grid
export const churchGalleryPhotos = [
  { id: 'gal-1', src: galary1, alt: 'PAG Ngungo Assembly worship & fellowship' },
  { id: 'gal-4', src: galary4, alt: 'PAG Ngungo Assembly congregation gathering' },
  { id: 'gal-5', src: galary5, alt: 'PAG Ngungo Assembly church service moment' },
  { id: 'gal-10', src: galary10, alt: 'PAG Ngungo Assembly ministry moment' },
  { id: 'gal-11', src: galary11, alt: 'PAG Ngungo Assembly fellowship highlight' },
  { id: 'gal-6', src: galary6, alt: 'PAG Ngungo Assembly sanctuary praise' },
  { id: 'gal-2', src: galary2, alt: 'PAG Ngungo Assembly worship service' },
  { id: 'gal-13', src: galary13, alt: 'PAG Ngungo Assembly church family' },
  { id: 'gal-3', src: galary3, alt: 'PAG Ngungo Assembly pastoral ministry' },
  { id: 'gal-7', src: galary7, alt: 'PAG Ngungo Assembly brethren in worship' },
  { id: 'gal-8', src: galary8, alt: 'PAG Ngungo Assembly gathering' },
  { id: 'gal-9', src: galary9, alt: 'PAG Ngungo Assembly congregation' },
  { id: 'gal-12', src: galary12, alt: 'PAG Ngungo Assembly fellowship' }
];

// Dynamic albums uploaded via Admin populate via API
export const galleryAlbums = [];
