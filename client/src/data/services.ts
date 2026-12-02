import { ServiceCategory } from '../types/booking';

export interface ServiceInfo {
  slug: string;
  title: string;
  bookingCategory: ServiceCategory;
  image: string;
  imageAlt: string;
  description: string;
  overview: string;
  information: string[];
  detailTitle?: string;
  detailDescription?: string;
  serviceIncludes?: string[];
  bookingActionLabel?: 'GET QUOTE' | 'ENQUIRE NOW';
}

export const SERVICE_CATALOG: ServiceInfo[] = [
  {
    slug: 'detailing',
    title: 'DETAILING',
    bookingCategory: 'detailing',
    image: '/images/services/detailing.jpg',
    imageAlt: 'Vehicle being carefully hand washed during detailing',
    description: 'Bring back a clean, refined finish with careful interior and exterior detailing.',
    overview: 'Our detailing service gives your vehicle focused care from the cabin to the paintwork, with attention to the details that make the finish feel fresh.',
    information: [
      'Careful interior and exterior cleaning',
      'Paint surface cleaning and gloss refinement',
      'Choose a detailing package when booking',
    ],
  },
  {
    slug: 'ceramic-coating',
    title: 'CERAMIC COATING',
    bookingCategory: 'ceramic_coating',
    image: '/images/services/ceramic-coating.png',
    imageAlt: 'Ceramic coating being applied to a vehicle panel',
    description: 'Enhance paint gloss with a protective ceramic coating and water-repellent finish.',
    overview: 'Ceramic coating adds a smooth protective layer over prepared paintwork to enhance gloss and make routine cleaning easier.',
    information: [
      'Paint preparation before coating',
      'Hydrophobic finish that helps repel water and dirt',
      'Professional application across suitable painted surfaces',
    ],
    detailDescription: 'Lock in a deep, mirror-like shine with long-lasting ceramic protection. Repels water, dirt, and UV damage while keeping your car looking newer for longer.',
    serviceIncludes: [
      'Premium Ceramic Coating Application',
      'Paint Surface Preparation',
      'High-Gloss Finish',
      'Hydrophobic Water Repellency',
      'UV & Contaminant Protection',
      'Final Quality Inspection',
    ],
    bookingActionLabel: 'GET QUOTE',
  },
  {
    slug: 'graphene-coating',
    title: 'GRAPHENE COATING',
    bookingCategory: 'graphene_coating',
    image: '/images/services/graphene-coating.jpg',
    imageAlt: 'Glossy vehicle paint with protective coating droplets',
    description: 'Add a graphene-enhanced protective finish for a slick, high-gloss appearance.',
    overview: 'Graphene coating is applied to prepared paintwork to create a slick finish with added resistance to everyday contamination.',
    information: [
      'Surface preparation for an even application',
      'Gloss-enhancing finish with water-beading properties',
      'Aftercare guidance to help maintain the coating',
    ],
    detailDescription: 'Experience next-level paint protection with graphene coating. Enjoy an ultra-gloss finish, superior durability, enhanced water repellency, and improved resistance to heat, dirt, and water spots.',
    serviceIncludes: [
      'Premium Graphene Coating Application',
      'Paint Surface Preparation',
      'Ultra-Gloss Finish',
      'Superior Hydrophobic Protection',
      'Heat, UV & Contaminant Resistance',
      'Final Quality Inspection',
    ],
    bookingActionLabel: 'GET QUOTE',
  },
  {
    slug: 'ppf',
    title: 'PPF',
    bookingCategory: 'ppf_film',
    image: '/images/services/ppf.jpg',
    imageAlt: 'Clear paint protection film being fitted to a vehicle',
    description: 'Help protect vulnerable painted panels from road debris and everyday wear.',
    overview: 'Paint Protection Film is a clear film fitted to selected painted panels to help defend the finish from stone chips and minor abrasions.',
    information: [
      'Clear film fitted to selected body panels',
      'Helps protect against road debris and minor scratches',
      'Coverage options can be discussed during your appointment',
    ],
    detailTitle: 'Paint Protection Film (PPF)',
    detailDescription: "Preserve your car's finish with premium Paint Protection Film. An invisible shield that protects against scratches, stone chips, stains, and everyday road damage.",
    serviceIncludes: [
      'Premium PPF Installation',
      'Precision-Cut Film Application',
      'Self-Healing Protection',
      'Scratch & Stone Chip Resistance',
      'UV & Stain Protection',
      'Bubble-Free Professional Finish',
    ],
    bookingActionLabel: 'GET QUOTE',
  },
  {
    slug: 'sun-film',
    title: 'SUN FILM',
    bookingCategory: 'sun_film',
    image: '/images/services/sun-film.png',
    imageAlt: 'Dark automotive window film on a vehicle side window',
    description: 'Improve cabin comfort with professionally fitted automotive window film.',
    overview: 'Automotive sun film helps manage glare and solar heat while adding a clean, finished look to your vehicle windows.',
    information: [
      'Film selected to suit your vehicle and requirements',
      'Helps reduce glare and solar heat inside the cabin',
      'Professional fitting for a neat finish',
    ],
    detailDescription: "Enhance driving comfort with premium automotive sun films that reduce cabin heat, block harmful UV rays, minimize glare, and protect your vehicle's interior without compromising visibility.",
    serviceIncludes: [
      'Premium Sun Film Installation',
      'Heat Rejection Technology',
      'UV Ray Protection',
      'Enhanced Privacy',
      'Glare Reduction',
      'Bubble-Free Professional Finish',
    ],
    bookingActionLabel: 'ENQUIRE NOW',
  },
];

export function findServiceBySlug(slug: string): ServiceInfo | undefined {
  return SERVICE_CATALOG.find((service) => service.slug === slug);
}
