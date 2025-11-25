// Mock list of trade roles for the filter
export const MOCK_TRADES = ['Plumber', 'Electrician', 'HVAC Tech', 'Delivery Driver'];

// Job status type
export type JobStatus = 'Scheduled' | 'In Progress' | 'Completed';

// Job interface
export interface Job {
  id: number;
  title: string;
  client: string;
  address: string;
  time: string;
  duration: number;
  trade: string;
  status: JobStatus;
  price?: number;
  notes?: string;
  date: string; // YYYY-MM-DD
  location: { lat: number; lng: number };
}

// Helper to get today's date string
const getToday = () => new Date().toISOString().split('T')[0];
const getTomorrow = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};
const getDayAfter = () => {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toISOString().split('T')[0];
};

// Mock initial data structure
export const initialJobs: Job[] = [
  {
    id: 1,
    title: 'Fix Leaky Faucet',
    client: 'J. Smith',
    address: '123 Main St, Glasgow',
    time: '09:00',
    duration: 60,
    trade: 'Plumber',
    status: 'Scheduled',
    price: 125,
    notes: 'Customer reports no hot water. Suspect pilot light issue.',
    date: getToday(),
    location: { lat: 55.8642, lng: -4.2518 }
  },
  {
    id: 2,
    title: 'Install New Outlet',
    client: 'A. Jones',
    address: '456 Oak Ave, Glasgow',
    time: '10:30',
    duration: 90,
    trade: 'Electrician',
    status: 'In Progress',
    price: 80,
    notes: 'Radiator in living room is cold. Needs bleeding or valve check.',
    date: getToday(),
    location: { lat: 55.8700, lng: -4.2700 }
  },
  {
    id: 3,
    title: 'Routine Maintenance',
    client: 'B. Miller',
    address: '789 Pine Ln, Glasgow',
    time: '14:00',
    duration: 120,
    trade: 'HVAC Tech',
    status: 'Completed',
    price: 250,
    notes: 'Annual gas safety certificate required for commercial property.',
    date: getTomorrow(),
    location: { lat: 55.8550, lng: -4.2400 }
  },
  {
    id: 4,
    title: 'Boiler Service',
    client: 'C. Davis',
    address: '321 Elm St, Glasgow',
    time: '11:00',
    duration: 60,
    trade: 'Plumber',
    status: 'Scheduled',
    price: 150,
    notes: 'Annual service.',
    date: getDayAfter(),
    location: { lat: 55.8600, lng: -4.2800 }
  },
];
