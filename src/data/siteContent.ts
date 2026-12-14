export const SITE_IMAGES = {
  heroWind: '/src/assets/images/hero_wind_turbines_1797158365217.jpg',
  aerialSolar: '/src/assets/images/aerial_solar_forest_1797158365513.jpg',
  ecoFarm: '/src/assets/images/eco_farm_turbines_1797158367674.jpg',
  solarTower: '/src/assets/images/futuristic_solar_tower_1797158366394.jpg',
  mountainLodge: '/src/assets/images/mountain_solar_lodge_1797158366540.jpg',
  engineersLineup: '/src/assets/images/solar_engineers_lineup_1797158367710.jpg',
} as const;

export interface NavItem {
  label: string;
  href: string;
  dropdown?: { label: string; description: string; href: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Demos',
    href: '#hero',
    dropdown: [
      { label: 'Wind & Solar Overview', description: 'Flagship clean-energy showcase', href: '#hero' },
      { label: 'Innovation Deck', description: 'Interactive milestone explorer', href: '#innovation' },
      { label: 'Service Architecture', description: 'Circular design & power grid', href: '#services' },
    ],
  },
  {
    label: 'Company',
    href: '#mission',
    dropdown: [
      { label: 'Our Mission', description: 'Circular living & clean power', href: '#mission' },
      { label: 'How We Help', description: 'Community & commercial impact', href: '#how-we-help' },
      { label: 'Leadership Team', description: 'Engineers behind GeeVolt', href: '#team' },
    ],
  },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#how-we-help' },
  {
    label: 'All Pages',
    href: '#join',
    dropdown: [
      { label: 'Sustainability Pledge', description: 'Start a clean energy plan', href: '#join' },
      { label: 'Newsletter & Updates', description: 'Stay informed on green tech', href: '#footer' },
    ],
  },
];

export interface InnovationSlide {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  metrics: string;
}

export const INNOVATION_SLIDES: InnovationSlide[] = [
  {
    id: 'people',
    title: 'Our people is the heart of our mission',
    description:
      'Our mission is to inspire and empower individuals and communities to make environmentally responsible decisions.',
    image: SITE_IMAGES.ecoFarm,
    imageAlt: 'Wind turbines, solar arrays, and an agricultural eco-farm under clear skies',
    metrics: '98.4% Community Grid Uptime',
  },
  {
    id: 'installation',
    title: 'Expert Installation',
    description:
      'Precision-engineered solar arrays and low-noise wind turbines deployed by certified regional teams with zero land disruption.',
    image: SITE_IMAGES.aerialSolar,
    imageAlt: 'Aerial view of solar panel rows nestled inside a vibrant green forest',
    metrics: '14-Day Average Site Commissioning',
  },
  {
    id: 'recycling',
    title: 'Circular Material Recovery',
    description:
      'Closed-loop photovoltaic glass and turbine composite recycling recovers 94% of raw silicon, aluminum, and copper.',
    image: SITE_IMAGES.solarTower,
    imageAlt: 'Lush green vertical eco-tower wrapped in solar panels',
    metrics: '94% Raw Material Recovery Rate',
  },
  {
    id: 'architecture',
    title: 'Net-Positive Architecture',
    description:
      'Architectural solar roofing and micro-storage integration turn rural homes and commercial hubs into clean power producers.',
    image: SITE_IMAGES.mountainLodge,
    imageAlt: 'Modern alpine eco-lodge equipped with rooftop solar panels',
    metrics: '420k Tons CO2 Offset Annually',
  },
];

export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  featured?: boolean;
}

export const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: 'sustainable-designs',
    title: 'Sustainable Designs',
    description: 'Our solar panels deliver maximum efficiency for architectural harmony.',
    image: SITE_IMAGES.mountainLodge,
    imageAlt: 'Timber eco-lodge with integrated rooftop solar panels',
    objectPosition: 'center center',
  },
  {
    id: 'recycling-systems',
    title: 'Advanced Recycling Systems',
    description: 'Closed-loop recovery pipelines reclaim valuable silicon and turbine alloys.',
    image: SITE_IMAGES.ecoFarm,
    imageAlt: 'Solar array and clean energy agricultural silo site',
    objectPosition: '68% center',
    featured: true,
  },
  {
    id: 'renewable-solutions',
    title: 'Renewable Energy Solutions',
    description: 'Utility-scale wind and solar microgrids engineered for resilient output.',
    image: SITE_IMAGES.aerialSolar,
    imageAlt: 'Solar panel array rows framed by green forest',
    objectPosition: 'center center',
  },
];

export interface HelpSpread {
  leftImage: string;
  leftAlt: string;
  leftCopy: string;
  quoteTitle: string;
  rightImage: string;
  rightAlt: string;
  rightCopy: string;
}

export const HELP_SPREADS: HelpSpread[] = [
  {
    leftImage: SITE_IMAGES.solarTower,
    leftAlt: 'Futuristic circular eco-tower integrated with solar terraces and lush greenery',
    leftCopy:
      'At GeeVolt, we are committed to pioneering solutions that reduce environmental impact and promote sustainable living. Our innovative designs and systems are at the forefront of eco-conscious development.',
    quoteTitle: 'Leading the Way in Eco-Friendly Innovation',
    rightImage: SITE_IMAGES.mountainLodge,
    rightAlt: 'Modern mountain eco-lodge powered by integrated rooftop solar panels',
    rightCopy:
      'Our mission is to inspire and empower individuals and communities to make environmentally responsible decisions. Through education and practical solutions, we enable a shift towards a greener lifestyle.',
  },
  {
    leftImage: SITE_IMAGES.ecoFarm,
    leftAlt: 'Combined wind turbine and ground-mounted solar farm on green meadow',
    leftCopy:
      'By pairing distributed wind generation with high-yield solar farms, local cooperatives achieve energy independence while preserving natural farmland and biodiversity.',
    quoteTitle: 'Designing Resilient Regional Microgrids',
    rightImage: SITE_IMAGES.aerialSolar,
    rightAlt: 'Aerial perspective of forested solar panel park',
    rightCopy:
      'Every installation is backed by lifecycle stewardship—ensuring panels, inverters, and batteries are refurbished or recycled cleanly at end of service.',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  cropX: number;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'leslie',
    name: 'Leslie Alexander',
    role: 'Lead Solar Systems Architect',
    specialty: 'Bifacial PV Microgrids & Forest Integration',
    experience: '11 years · 180 MW deployed',
    cropX: 25,
  },
  {
    id: 'ronald',
    name: 'Ronald Richards',
    role: 'Director of Wind Operations',
    specialty: 'Onshore Turbine Siting & Grid Balancing',
    experience: '14 years · 92 sites commissioned',
    cropX: 41.5,
  },
  {
    id: 'brooklyn',
    name: 'Brooklyn Simmons',
    role: 'Head of Circular Recycling',
    specialty: 'Silicon Wafer & Blade Composite Recovery',
    experience: '9 years · 94% recovery yield',
    cropX: 59,
  },
  {
    id: 'wade',
    name: 'Wade Warren',
    role: 'Principal Field Engineer',
    specialty: 'Alpine & Off-Grid Hybrid Storage',
    experience: '12 years · 340+ installations',
    cropX: 76,
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Service',
    links: [
      { label: 'Consulting', href: '#services' },
      { label: 'Engineering', href: '#innovation' },
      { label: 'Maintenance', href: '#how-we-help' },
    ],
  },
  {
    heading: 'Product',
    links: [
      { label: 'Road lamp', href: '#services' },
      { label: 'Solar Panel', href: '#hero' },
      { label: 'Surya off', href: '#innovation' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '#mission' },
      { label: 'Pricing', href: '#join' },
      { label: 'Our team', href: '#team' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Projects', href: '#how-we-help' },
      { label: 'Blog', href: '#innovation' },
      { label: 'Contact', href: '#footer' },
    ],
  },
];
