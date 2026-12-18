// Workshop content. Keep in step with the JSON-LD schema in index.html and public/llms.txt.
export const PHONE = '919249344804';
export const PHONE_DISPLAY = '+91 92493 44804';
export const MAPS_URL = 'https://share.google/SjlBtR5XhE4oxuc8A';
export const REVIEW_URL = 'https://g.page/r/CedBA0xgrBVcEBM/review';
export const MAP_EMBED = 'https://www.google.com/maps?cid=6635399155592413671&output=embed';
export const QUICK_WHATSAPP = `https://wa.me/${PHONE}?text=${encodeURIComponent("Hello Ambady Motors! I'd like to book a service. Please confirm availability and an estimate.")}`;

export const SERVICE_OPTIONS = [
  'General service & oil change',
  'Engine diagnostics & repair',
  'Brake, clutch & suspension',
  'Electrical & battery repair',
  'Spares & accessories',
  'Breakdown & pickup enquiry'
];

export const SERVICES = [
  {
    value: SERVICE_OPTIONS[0],
    title: 'General service & oil change',
    body: 'Routine maintenance and synthetic oil options to keep your everyday ride running smoothly.',
    tag: 'Routine care · Timing confirmed on enquiry',
    icon: 'M6 7h12M8 3v8m8-8v8M6 11h12v10H6z'
  },
  {
    value: SERVICE_OPTIONS[1],
    title: 'Engine overhaul & diagnostics',
    body: 'From unusual noises to lost performance, start with a careful assessment and a clear repair estimate.',
    tag: 'Inspection first · Parts dependent',
    icon: 'M3 8h4l3-4h7v4h4v10h-4v3H7v-4H3zM10 12h5m-2-2v4'
  },
  {
    value: SERVICE_OPTIONS[2],
    title: 'Brakes, clutch & suspension',
    body: 'Restore stopping confidence, smoother gear changes and controlled handling.',
    tag: 'Timing after inspection',
    icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8v8m-4-4h8'
  },
  {
    value: SERVICE_OPTIONS[3],
    title: 'Electrical, battery & wiring',
    body: 'Get starting, charging, wiring and ECU concerns assessed at the workshop.',
    tag: 'Diagnostic assessment required',
    icon: 'M5 7h14v13H5zM9 3h6v4M8 12h3m-1-1v3m4-2h3'
  },
  {
    value: SERVICE_OPTIONS[4],
    title: 'OEM spares & accessories',
    body: 'Enquire about genuine OEM spares and accessories compatible with your bike.',
    tag: 'Parts subject to availability',
    icon: 'm12 3 9 5v9l-9 5-9-5V8zM3 8l9 5 9-5m-9 5v9'
  },
  {
    value: SERVICE_OPTIONS[5],
    title: 'Breakdown & pickup assistance',
    body: 'Need help getting to the workshop? Ask about local pickup and breakdown assistance.',
    tag: 'Availability confirmed on enquiry',
    icon: 'M3 6h12v12H3zM15 10h4l3 4v4h-7M6 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4m12 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4'
  }
];

export const QUICK_SERVICES = [
  { label: '01 / Maintain', title: 'Routine service', value: SERVICE_OPTIONS[0] },
  { label: '02 / Restore', title: 'Diagnostics & repair', value: SERVICE_OPTIONS[1] },
  { label: '03 / Refine', title: 'Brakes & suspension', value: SERVICE_OPTIONS[2] }
];

export const STATS = [
  { value: 25, suffix: '+', label: 'Years of two-wheeler experience' },
  { value: 250, prefix: '₹', label: 'OBD scanning from, incl. labour & tax' },
  { value: 8, label: 'Brands we service under one roof' },
  { value: 6, label: 'Days a week, 10 AM to 7:30 PM' }
];

export const VALUES = [
  { label: '01 / Listen', title: 'Your concerns come first.', body: 'Describe the sound, feel or starting issue. Those details help guide the assessment.' },
  { label: '02 / Explain', title: 'Know what comes next.', body: 'Discuss the work, parts and expected timing with the workshop before confirming.' },
  { label: '03 / Care', title: 'Keep your ride moving.', body: 'Practical maintenance and repair support for your everyday two-wheeler.' }
];

export const STANDARDS = [
  { feature: 'BS6 fault diagnosis', ours: 'Digital OBD-II scanning · From ₹250', meaning: 'Fault-code checks to guide diagnosis.' },
  { feature: 'Pricing & parts', ours: 'Upfront WhatsApp estimates & genuine spares', meaning: 'Discuss the repair and parts cost before confirming work.' },
  { feature: 'Routine service', ours: 'Same-day service & 30-minute express oil service', meaning: 'Ask about a suitable slot and availability when booking.' },
  { feature: 'Local convenience', ours: 'Thiruvambady · UPI & digital billing', meaning: 'Local workshop access with convenient payment options.' }
];

export const BRANDS = [
  { name: 'Hero', color: '#ed1c24' },
  { name: 'Honda', color: '#e52b30' },
  { name: 'Bajaj', color: '#3187d9' },
  { name: 'TVS', color: '#ec3237' },
  { name: 'Yamaha', color: '#ed3038' },
  { name: 'Ola', color: '#e64a36' },
  { name: 'Suzuki', color: '#448cdb' },
  { name: 'KTM', color: '#ff6600' }
];

export const TICKER = ['Periodic service', 'BS6 OBD-II diagnostics', 'Engine repair', 'Brakes & clutch', 'Suspension', 'Electrical & battery', 'Genuine spares', 'Breakdown help'];

export const FAQS = [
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
