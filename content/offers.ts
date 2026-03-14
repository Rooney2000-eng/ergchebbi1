export type OfferKey =
  | 'camelSunset'
  | 'luxuryCamp'
  | 'quadAdventure'
  | 'private4x4'
  | 'marrakechEscape';

export type Offer = {
  key: OfferKey;
  pricing: 'perPerson' | 'perVehicle';
  price: number;
  duration: string;
  image: string;
  included: string[];
  highlighted?: boolean;
};

export const offers: Offer[] = [
  {
    key: 'camelSunset',
    pricing: 'perPerson',
    price: 35,
    duration: '2h',
    image: 'camel',
    included: ['camel-guide', 'sunset-stop', 'sandboarding'],
  },
  {
    key: 'luxuryCamp',
    pricing: 'perPerson',
    price: 95,
    duration: '1 night',
    image: 'camp',
    included: ['camel-arrival', 'private-tent', 'dinner-breakfast', 'berber-show'],
    highlighted: true,
  },
  {
    key: 'quadAdventure',
    pricing: 'perVehicle',
    price: 80,
    duration: '1h',
    image: 'quad',
    included: ['helmet', 'guide', 'photo-stops'],
  },
  {
    key: 'private4x4',
    pricing: 'perVehicle',
    price: 180,
    duration: 'half day',
    image: 'offroad',
    included: ['driver', 'khamlia', 'nomad-tea', 'panoramic-dunes'],
  },
  {
    key: 'marrakechEscape',
    pricing: 'perPerson',
    price: 240,
    duration: '3 days',
    image: 'sunset',
    included: ['transport', 'camp-night', 'camel', 'breakfast-dinner'],
  },
];
