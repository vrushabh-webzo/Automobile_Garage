// src/services/api.js
import servicesData from '@/data/services.json';
import packagesData from '@/data/packages.json';
import brandsData from '@/data/brands.json';
import reviewsData from '@/data/reviews.json';
import offersData from '@/data/offers.json';

const delay = (ms = 320) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Lightweight fetch wrapper with error handling (no axios).
 */
export async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

// Seeded live jobs for the Live Job Tracker & Admin panel
const INITIAL_JOBS = [
  {
    jobId: 'AT-2026-4812',
    phone: '9825011223',
    customerName: 'Rohan Patel',
    vehicle: 'Hyundai Creta SX (2022)',
    regNumber: 'GJ-01-KR-4812',
    packageOrService: 'Standard Service + AC Check',
    statusIndex: 3, // In Progress
    mechanic: 'Vikram Jadeja',
    bay: 'Bay 03 • Hydraulic Lift',
    eta: 'Today, 4:30 PM',
    estimatedTotal: 5899,
    healthScore: 86,
    approvalPending: {
      item: 'Front Brake Pad Set (OEM)',
      reason: 'Current pad thickness measured at 2.4 mm (minimum safe 3.0 mm)',
      cost: 2150,
      approved: false,
    },
    updates: [
      { time: '09:40 AM', text: 'Vehicle received by driver Mahesh; odometer 34,210 km', photo: true },
      { time: '10:25 AM', text: '40-point digital inspection & OBD-II scan completed', photo: true },
      { time: '11:10 AM', text: 'Synthetic 5W-30 oil & OEM filters replaced', photo: false },
    ],
  },
  {
    jobId: 'AT-2026-4799',
    phone: '9898044556',
    customerName: 'Meera Deshmukh',
    vehicle: 'Honda City ZX (2021)',
    regNumber: 'GJ-01-MN-7721',
    packageOrService: 'Denting & Paint Booth Finish',
    statusIndex: 5, // Ready
    mechanic: 'Imran Qureshi',
    bay: 'Paint Booth 01',
    eta: 'Ready for Delivery',
    estimatedTotal: 6200,
    healthScore: 94,
    approvalPending: null,
    updates: [
      { time: 'Yesterday, 11:00 AM', text: 'Rear quarter panel dent pulled & primed', photo: true },
      { time: 'Today, 10:15 AM', text: 'Pearl White 2K clearcoat cured & wet-sanded', photo: true },
      { time: 'Today, 12:30 PM', text: 'Final QC inspection passed; foam wash complete', photo: false },
    ],
  },
];

export const mockApi = {
  async getServices() {
    await delay(280);
    return [...servicesData];
  },
  async getPackages() {
    await delay(240);
    return packagesData;
  },
  async getBrands() {
    await delay(180);
    return brandsData;
  },
  async getReviews() {
    await delay(220);
    return [...reviewsData];
  },
  async getOffers() {
    await delay(180);
    return [...offersData];
  },
  async submitBooking(payload) {
    await delay(480);
    const id = `AT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    return {
      bookingId: id,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
      ...payload,
    };
  },
  async lookupJob(query) {
    await delay(320);
    const clean = String(query || '').trim().toUpperCase();
    const found = INITIAL_JOBS.find(
      (j) =>
        j.jobId.toUpperCase() === clean ||
        j.phone.slice(-10) === clean.replace(/\D/g, '').slice(-10) ||
        j.regNumber.toUpperCase() === clean
    );
    if (!found) {
      throw new Error('No active job found for that Job ID, Registration, or Phone.');
    }
    return found;
  },
  async getInitialJobs() {
    await delay(240);
    return INITIAL_JOBS;
  },
  async login({ email, password }) {
    await delay(350);
    if (!email || !password) throw new Error('Invalid credentials');
    const isAdmin = email.toLowerCase().includes('admin');
    return {
      user: {
        id: isAdmin ? 'usr-admin' : 'usr-101',
        name: isAdmin ? 'Vikram Jadeja (Admin)' : 'Aarav Mehta',
        email,
        phone: '9825011223',
        role: isAdmin ? 'admin' : 'customer',
      },
      token: `mock-jwt-${Date.now()}`,
    };
  },
  async register({ name, email, phone }) {
    await delay(350);
    return {
      user: {
        id: `usr-${Date.now()}`,
        name,
        email,
        phone,
        role: 'customer',
      },
      token: `mock-jwt-${Date.now()}`,
    };
  },
};
