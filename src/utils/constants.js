// src/utils/constants.js
export const GARAGE_CONFIG = {
  name: 'Samarth Autocare',
  shortName: 'Samarth Autocare',
  subtitle: 'Multi Car Workshop',
  tagline: 'Multi Car Workshop • Dealer-Grade Precision.',
  city: 'Ahmedabad',
  state: 'Gujarat',
  country: 'India',
  cityState: 'Ahmedabad, India',
  address: 'Plot 14, SG Highway Service Road, Bodakdev, Ahmedabad, Gujarat 380054',
  phone: '+91 79 4800 9210',
  phoneHref: 'tel:+917948009210',
  whatsappNumber: '917948009210',
  email: 'service@samarthautocare.in',
  hoursWeekday: 'Mon–Sat: 8:30 AM – 8:30 PM',
  hoursSunday: 'Sun: 9:30 AM – 5:00 PM',
  gstin: '24AABCA8942K1Z5',
  warrantyDays: 30,
  warrantyKm: 1500,
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=72.496%2C23.025%2C72.525%2C23.050&layer=mapnik',
  mapDirectionsUrl: 'https://maps.google.com/?q=Bodakdev+SG+Highway+Ahmedabad',
  stats: [
    { label: 'Cars Serviced', value: 12400, suffix: '+' },
    { label: 'Google Rating', value: 4.9, decimals: 1, suffix: '★' },
    { label: 'Years Experience', value: 15, suffix: '+' },
    { label: 'OEM Parts Guarantee', value: 100, suffix: '%' },
  ],
};

export const VEHICLE_CATEGORIES = ['Hatchback', 'Sedan', 'SUV'];

export const FUEL_TYPES = ['Petrol', 'Diesel', 'CNG', 'Electric / Hybrid'];

export const TIME_SLOTS = [
  { id: '09:00', label: '09:00 AM – 10:30 AM', available: true },
  { id: '11:00', label: '11:00 AM – 12:30 PM', available: true },
  { id: '13:00', label: '01:00 PM – 02:30 PM', available: false },
  { id: '15:00', label: '03:00 PM – 04:30 PM', available: true },
  { id: '17:00', label: '05:00 PM – 06:30 PM', available: true },
];

export const JOB_STATUS_STEPS = [
  'Received',
  'Inspection',
  'Approval',
  'In Progress',
  'Quality Check',
  'Ready',
  'Delivered',
];

export const STORAGE_KEYS = {
  AUTH: 'apex_torque_auth',
  THEME: 'apex_torque_theme',
  BOOKING_DRAFT: 'apex_torque_booking_draft',
  LANG: 'apex_torque_lang',
  COOKIE_CONSENT: 'apex_torque_cookie_consent',
};
