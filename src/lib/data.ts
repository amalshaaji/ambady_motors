// Workshop content. Keep FAQ text in step with the JSON-LD schema in index.html and public/llms.txt.
export const PHONE = '919249344804';
export const PHONE_DISPLAY = '+91 92493 44804';
export const MAPS_URL = 'https://share.google/SjlBtR5XhE4oxuc8A';
export const REVIEW_URL = 'https://g.page/r/CedBA0xgrBVcEBM/review';
export const MAP_EMBED = 'https://www.google.com/maps?cid=6635399155592413671&output=embed';

export type Service = { code: string; title: string; body: string; tag: string; icon: string };

export const SERVICES: Service[] = [
  {
    code: 'SRV-01 // GEN-SVC',
    title: 'Periodic General Service',
    body: 'Oil change, chain clean-and-lube, and cable and fastener checks. The routine care that keeps your daily ride smooth.',
    tag: 'Ask about same-day slots',
    icon: 'M6 7h12M8 3v8m8-8v8M6 11h12v10H6z'
  },
  {
    code: 'SRV-02 // ECU-DIAG',
    title: 'OBD-II & ECU Diagnostics',
    body: 'Digital fault-code scanning for BS6 bikes and scooters to find check-engine and fuel-injection issues before guessing at parts.',
    tag: 'Model compatibility confirmed on booking',
    icon: 'M4 5h16v11H4zM8 20h8M12 16v4M8 10h2l1-2 2 4 1-2h2'
  },
  {
    code: 'SRV-03 // ENG-CLT',
    title: 'Engine Overhaul & Clutch',
    body: 'Unusual noise, smoke or lost power assessed first, then a clear estimate for top-end, clutch plate or full engine work.',
    tag: 'Inspection first · Parts dependent',
    icon: 'M3 8h4l3-4h7v4h4v10h-4v3H7v-4H3zM10 12h5m-2-2v4'
  },
  {
    code: 'SRV-04 // BRK-SUS',
    title: 'Brake & Suspension Tuning',
    body: 'Pads, shoes, discs and fluid, plus fork seals and rear shock setup for confident stopping and controlled handling.',
    tag: 'Timing after inspection',
    icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8'
  },
  {
    code: 'SRV-05 // ELC-RST',
    title: 'Electrical Restoration',
    body: 'Starting, charging, battery, wiring harness and lighting faults traced and repaired at the workshop.',
    tag: 'Diagnostic assessment required',
    icon: 'M13 2 4 14h7l-1 8 9-12h-7z'
  },
  {
    code: 'SRV-06 // TYR-WHL',
    title: 'Tyre & Wheel Alignment',
    body: 'Tyre replacement, puncture repair, wheel alignment and bearing checks so your bike tracks straight and true.',
    tag: 'Tyres subject to availability',
    icon: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 2v5m0 10v5M2 12h5m10 0h5'
  }
];

export type Bay = { gear: string; title: string; models: string[]; body: string; img: string; w: number; h: number; alt: string };

export const BAYS: Bay[] = [
  {
    gear: '1ST',
    title: 'Daily Commuters & Scooters',
    models: ['Honda', 'Hero', 'TVS', 'Yamaha', 'Suzuki'],
    body: 'The bikes that do the school run and the office commute. Fast turnaround, routine care and honest estimates.',
    img: '/assets/photos/bay-commuter.webp',
    w: 800,
    h: 1000,
    alt: 'A blue scooter parked beneath a flowering tree'
  },
  {
    gear: '2ND',
    title: 'Cruisers & Modern Classics',
    models: ['Royal Enfield', 'Jawa', 'Yezdi', 'Honda CB350'],
    body: 'Long-stroke engines and long rides. Tappet settings, chain care and the small details that keep a classic sounding right.',
    img: '/assets/photos/bay-classic.webp',
    w: 800,
    h: 1000,
    alt: 'A Royal Enfield classic parked at the side of a road'
  },
  {
    gear: '3RD',
    title: 'Performance & Sports Bikes',
    models: ['KTM Duke / RC', 'Pulsar NS / RS', 'Yamaha R15 / MT'],
    body: 'High-revving engines that reward precise work. Diagnostics, brakes and chain set-up handled with care.',
    img: '/assets/photos/bay-sport.webp',
    w: 800,
    h: 1000,
    alt: 'A KTM Duke on a road lined with trees'
  },
  {
    gear: '4TH',
    title: 'Adventure & Off-Roaders',
    models: ['Hero XPulse', 'Himalayan', 'KTM Adventure'],
    body: 'Bikes that come back muddy. Suspension, spoke wheels, air filters and sealing checked after every trail.',
    img: '/assets/photos/bay-adventure.webp',
    w: 800,
    h: 1000,
    alt: 'Two dual-sport motorcycles parked side by side at night'
  }
];

export type Hotspot = { id: string; label: string; x: number; y: number; items: string[] };

// Positions are in the 800 × 480 schematic's coordinates.
export const HOTSPOTS: Hotspot[] = [
  { id: 'engine', label: 'Engine', x: 392, y: 312, items: ['Oil level, grade and leaks', 'Idle and throttle response', 'Air filter and spark plug', 'Unusual noise or smoke'] },
  { id: 'brakes', label: 'Brakes', x: 610, y: 340, items: ['Pad and shoe wear', 'Disc and drum condition', 'Brake fluid level', 'Lever and pedal feel'] },
  { id: 'chain', label: 'Chain / Sprocket', x: 282, y: 352, items: ['Chain slack and lubrication', 'Sprocket tooth wear', 'Rear wheel alignment'] },
  { id: 'ecu', label: 'Battery / ECU', x: 318, y: 226, items: ['Battery voltage and charging', 'OBD-II fault codes', 'Wiring and connectors', 'Lights, horn and indicators'] },
  { id: 'suspension', label: 'Suspension', x: 566, y: 236, items: ['Fork oil seals', 'Rear shock preload and damping', 'Steering bearing play'] }
];

export type Metric = { value: number; suffix?: string; label: string; unit?: string };

export const METRICS: Metric[] = [
  { value: 25, suffix: '+', label: 'Inspection points on every service' },
  { value: 100, suffix: '%', label: 'Genuine OEM spares' },
  { value: 15, unit: 'MIN', label: 'Express OBD scan' }
];

export const BIKE_TYPES = ['Scooter', 'Commuter', 'Cruiser', 'Sports', 'Adventure'];
export const CHECKLIST = ['General service', 'OBD / ECU diagnostics', 'Engine & clutch', 'Brakes & suspension', 'Electrical', 'Tyres & wheels', 'Breakdown & pickup'];
export const SLOTS = ['Morning · 10 AM–1 PM', 'Afternoon · 1–4 PM', 'Evening · 4–7:30 PM'];

export const FAQS: [string, string][] = [
  ['Where is Ambady Motors located?', 'We are at Thiruvambady, Alappuzha, Kerala 688001. Use the directions link below to plan your visit.'],
  ['Do you offer BS6 OBD-II diagnostics?', 'Yes. We offer digital OBD-II fault scanning to help assess BS6 motorcycle and scooter concerns. Contact us with your model to confirm diagnostic compatibility.'],
  ['Which bike and scooter brands do you service?', 'We offer multi-brand servicing for Hero, Honda, Bajaj, TVS, Yamaha, Suzuki, KTM and Ola. Compatibility and parts availability depend on the model.'],
  ['How long does a service take?', 'Ask about 30-minute express oil service and same-day routine servicing when booking. Timing depends on inspection, your bike, parts availability and the workshop schedule.'],
  ['How do I get an estimate or book a service?', 'Use the booking form to select your bike category and service, add your model and any complaints, then continue on WhatsApp. You can also call +91 92493 44804. The workshop confirms the estimate and appointment.'],
  ['What are your opening hours?', 'Monday–Saturday, 10 AM–7:30 PM. Sunday closed. Public holiday hours may differ; call ahead to confirm.'],
  ['Where can I get BS6 check-engine light scanning near Thiruvampady, Alappuzha?', 'Ambady Motors in Thiruvambady, Alappuzha offers digital OBD-II diagnostics. Share your bike or scooter model so we can confirm compatibility and arrange an assessment.'],
  ['Does Ambady Motors offer same-day scooter repair in Thiruvambady?', 'Ask about same-day routine scooter servicing when booking. Repair turnaround depends on the fault, inspection, parts and workshop availability; the workshop confirms timing before you visit.'],
  ['How much does general service or OBD scanning cost at Ambady Motors?', 'OBD scanning starts at ₹250, including labour and tax. Confirm diagnostic compatibility for your bike or scooter model when booking. General service, oil, replacement parts and repairs are quoted separately before work begins.']
];
