export interface Vehicle {
  id: string;
  year: number;
  make: string;
  model: string;
  trim?: string;
  price: number;
  mileage: number;
  exteriorColor: string;
  interiorColor: string;
  transmission: string;
  drivetrain: string;
  engine: string;
  fuelType: string;
  vin: string;
  images: string[];
  features: string[];
  description: string;
}

export const vehicles: Vehicle[] = [
  {
    id: '1',
    year: 2021,
    make: 'Mercedes-Benz',
    model: 'E-Class',
    trim: 'E 350 4MATIC',
    price: 47995,
    mileage: 28450,
    exteriorColor: 'Obsidian Black',
    interiorColor: 'Macchiato Beige',
    transmission: '9-Speed Automatic',
    drivetrain: 'All-Wheel Drive',
    engine: '2.0L Turbo I-4',
    fuelType: 'Premium Gasoline',
    vin: 'W1KZF8DB5MA123456',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&h=600&fit=crop',
    ],
    features: ['Premium Package', 'Burmester Sound', 'Panoramic Roof', 'Heated Seats', 'Navigation'],
    description: 'Impeccably maintained E-Class with full service history. One owner, non-smoker vehicle.',
  },
  {
    id: '2',
    year: 2022,
    make: 'BMW',
    model: '5 Series',
    trim: '530i xDrive',
    price: 52900,
    mileage: 19200,
    exteriorColor: 'Alpine White',
    interiorColor: 'Cognac',
    transmission: '8-Speed Automatic',
    drivetrain: 'All-Wheel Drive',
    engine: '2.0L TwinPower Turbo',
    fuelType: 'Premium Gasoline',
    vin: 'WBA53BH06NCK78901',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1520050206757-24e71b5fcd32?w=800&h=600&fit=crop',
    ],
    features: ['M Sport Package', 'Harman Kardon', 'Driving Assistant', 'Wireless Charging', 'Apple CarPlay'],
    description: 'Stunning 5 Series with rare Cognac interior. M Sport aesthetics with executive comfort.',
  },
  {
    id: '3',
    year: 2020,
    make: 'Lexus',
    model: 'RX',
    trim: 'RX 350 F Sport',
    price: 42500,
    mileage: 34800,
    exteriorColor: 'Matador Red',
    interiorColor: 'Black',
    transmission: '8-Speed Automatic',
    drivetrain: 'All-Wheel Drive',
    engine: '3.5L V6',
    fuelType: 'Premium Gasoline',
    vin: '2T2HZMDA5LC234567',
    images: [
      'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&h=600&fit=crop',
    ],
    features: ['F Sport Package', 'Mark Levinson Audio', 'Heads-Up Display', 'Adaptive Cruise', 'Ventilated Seats'],
    description: 'Bold and reliable RX 350 F Sport. Toyota quality with Lexus luxury.',
  },
  {
    id: '4',
    year: 2023,
    make: 'Porsche',
    model: 'Cayenne',
    trim: 'Base',
    price: 79900,
    mileage: 8500,
    exteriorColor: 'Carrara White',
    interiorColor: 'Bordeaux Red',
    transmission: '8-Speed Tiptronic',
    drivetrain: 'All-Wheel Drive',
    engine: '3.0L Turbo V6',
    fuelType: 'Premium Gasoline',
    vin: 'WP1AA2AY5PDA45678',
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=800&h=600&fit=crop',
    ],
    features: ['Sport Chrono', 'BOSE Surround', 'Panoramic Roof', 'Lane Keep Assist', '21" Wheels'],
    description: 'Nearly new Cayenne with stunning Bordeaux interior. Full warranty remaining.',
  },
  {
    id: '5',
    year: 2021,
    make: 'Audi',
    model: 'A6',
    trim: 'Premium Plus 55',
    price: 45750,
    mileage: 31200,
    exteriorColor: 'Mythos Black',
    interiorColor: 'Atlas Beige',
    transmission: '7-Speed S tronic',
    drivetrain: 'quattro AWD',
    engine: '3.0L Turbo V6',
    fuelType: 'Premium Gasoline',
    vin: 'WAUK8AF21MN567890',
    images: [
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?w=800&h=600&fit=crop',
    ],
    features: ['Virtual Cockpit', 'Bang & Olufsen', 'Matrix LED', 'Air Suspension', 'S Line'],
    description: 'Tech-loaded A6 with the powerful 3.0T engine. Exceptional highway cruiser.',
  },
];
