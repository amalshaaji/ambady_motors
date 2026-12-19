export const phone = '919249344804'
export const maps = 'https://share.google/SjlBtR5XhE4oxuc8A'
export const number = (n: number) => String(n).padStart(2, '0')

export const divisions = [
  {
    id: 'periodic', title: 'Periodic & Commuter Care', photo: 'chain', alt: 'Checking chain slack at the rear sprocket',
    intro: 'Everyday care for scooters and commuter bikes, from fresh oil and filters to chain and brake adjustment.',
    detail: 'Tell us your mileage and when the last service was done. We compare the bike with its service schedule and separate the essentials from work that can wait.',
    checks: ['Engine oil grade and level', 'Oil and air filters', 'Chain slack and lubrication or scooter belt wear', 'Brake response and pad wear', 'Tyre pressure and tread', 'Lights, horn and controls'],
  },
  {
    id: 'diagnostics', title: 'OBD-II & BS6/BS7 Diagnostics', photo: 'sensors', alt: 'Engine casing and sensor wiring on a Honda motorcycle',
    intro: 'ECU fault codes and live sensor data help us trace a warning light, rough idle or loss of power.',
    detail: 'Share the model, year and when the problem appears. We confirm connector and software compatibility before booking. A scan guides our tests, from fuel delivery to throttle response.',
    checks: ['Model and diagnostic port compatibility', 'Stored and active fault codes', 'Live sensor readings', 'Injector flow and cleaning needs', 'Throttle body and synchronisation', 'Post-service scan'],
  },
  {
    id: 'touring', title: 'Performance & Touring Prep', photo: 'touring', alt: 'A touring bike and tools in the service bay',
    intro: 'Long-haul inspections, fork oil tuning and brake upgrades for KTM, Royal Enfield, Yamaha and Dominar riders.',
    detail: 'Bring us your route, luggage plans and expected distance. We assess the bike under touring conditions and discuss suitable upgrades, including sintered pads where compatible.',
    checks: ['Valve clearance', 'Fork oil, seals and preload', 'Brake pad material and disc condition', 'Tyres and wheel bearings', 'Drive chain and sprockets', 'Luggage mounts and fasteners'],
  },
  {
    id: 'overhaul', title: 'Engine & Gearbox Overhaul', photo: 'engine', alt: 'Hands fitting a component to an exposed engine',
    intro: 'Crank, clutch, bore and piston rebuilds measured against factory tolerances.',
    detail: 'We start with the symptoms and measurements. Before ordering parts, we explain what can be reused and what needs replacing.',
    checks: ['Compression and oil condition', 'Bore and piston clearance', 'Crankshaft runout', 'Clutch plates and springs', 'Gear teeth, shafts and bearings', 'Reassembly and leak check'],
  },
  {
    id: 'electrical', title: 'Electrical & Custom Wiring', photo: 'lighting', alt: 'Headlamp and cables of a classic motorcycle',
    intro: 'From intermittent starting faults to auxiliary lights, we trace the circuit and build clean, protected harnesses.',
    detail: 'Tell us about recent accessory installs and when the battery last went flat. We check charging capacity before planning any new electrical load.',
    checks: ['Battery load test', 'Stator output', 'Regulator and rectifier', 'Grounds and connectors', 'Harness routing and fuse protection', 'Lighting and accessory operation'],
  },
]
export type Division = typeof divisions[number]

type Group = { title: string; items: [name: string, duration: string][] }
export const groups: Group[] = [
  { title: 'Periodic Care', items: [
    ['Periodic service','2–3 hrs'], ['Oil & filter change','30 min'], ['Chain clean & lube','25 min'],
    ['Air filter service','20 min'], ['Spark plug service','20 min'], ['Cable adjustment','20 min'],
    ['Scooter CVT service','1 hr'], ['25-point inspection','45 min'], ['Coolant change','45 min'],
    ['Clutch free play','15 min'], ['Fastener check','30 min'], ['Pre-tour inspection','2 hrs'],
  ] },
  { title: 'ECU & Diagnostics', items: [
    ['OBD-II scan','15 min'], ['Live sensor analysis','45 min'], ['Fuel injector cleaning','1 hr'],
    ['Throttle body service','1 hr'], ['Throttle synchronisation','1 hr'], ['Battery load test','15 min'],
    ['Charging system test','45 min'], ['Wiring fault tracing','1 hr'], ['Auxiliary light wiring','2 hrs'],
  ] },
  { title: 'Brakes & Suspension', items: [
    ['Brake pad replacement','30 min'], ['Fork oil change','2 hrs'], ['Front-end overhaul','1 day'],
    ['Brake fluid flush','45 min'], ['Caliper service','1 hr'], ['Disc runout check','30 min'],
    ['Fork seal replacement','2 hrs'], ['Steering bearing service','2 hrs'], ['Shock preload setup','30 min'],
    ['Drum brake service','45 min'], ['Wheel bearing service','1 hr'],
  ] },
  { title: 'Engine & Drivetrain', items: [
    ['Valve clearance','2 hrs'], ['Clutch rebuild','3 hrs'], ['Compression test','45 min'],
    ['Top-end rebuild','2 days'], ['Crankshaft rebuild','3 days'], ['Gearbox overhaul','3 days'],
    ['Piston & ring service','2 days'], ['Timing chain service','4 hrs'], ['Cylinder head service','1 day'],
    ['Sprocket kit fitting','1 hr'], ['Drive belt replacement','1 hr'], ['Oil leak diagnosis','1 hr'],
    ['Engine mount check','30 min'], ['Full engine overhaul','5 days'],
  ] },
]

export const processSteps = [
  ['We Inspect', 'We pair a digital OBD-II scan on compatible bikes with a 25-point physical check before undoing the first bolt.'],
  ['We Calibrate', 'We work in a clean bay, using factory torque settings and OEM or trusted aftermarket parts you approve.'],
  ['We Deliver', 'We road-test your bike and give you a digital summary of the work, measurements and next service date.'],
]

export type Panel = { kind: 'menu' | 'enquiry' } | { kind: 'division' | 'checklist'; division: Division }
