import { Car, GraduationCap, HeartPulse, Landmark, RadioTower, ShoppingBag, type LucideIcon } from 'lucide-react'
import type { ServiceSlug } from './services'

export interface Industry {
  id: string
  name: string
  icon: LucideIcon
  image: string
  imageAlt: string
  short: string
  overview: string
  services: { slug: ServiceSlug; how: string }[]
}

export const industries: Industry[] = [
  {
    id: 'retail',
    name: 'Retail',
    icon: ShoppingBag,
    image: 'industry-retail',
    imageAlt: 'A shop assistant serving a customer who is paying by phone',
    short: 'Stores, e-commerce and the inventory systems behind them.',
    overview:
      'Retail runs on systems that have to agree with each other: storefront, stock, suppliers and payments. We help retail teams build, test and staff the software that keeps them in step.',
    services: [
      { slug: 'software-development', how: 'E-commerce, inventory and vendor management applications' },
      { slug: 'software-testing', how: 'Web and mobile testing of the buying journey' },
      { slug: 'technical-writing', how: 'Product descriptions and online content' },
    ],
  },
  {
    id: 'automotive',
    name: 'Automotive',
    icon: Car,
    image: 'industry-automotive',
    imageAlt: 'The front of a silver car in low light',
    short: 'Connected products, supply chains and technical information.',
    overview:
      'Vehicles and the businesses around them depend on software, supply chains and precise technical information. We support automotive organisations with development skills, documentation and training.',
    services: [
      { slug: 'staffing-solutions', how: 'Engineers, testers and project managers for technical teams' },
      { slug: 'technical-writing', how: 'User manuals and product specifications' },
      { slug: 'technical-training', how: 'Product and process training' },
    ],
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    icon: HeartPulse,
    image: 'industry-healthcare',
    imageAlt: 'A clinician in a white coat with a stethoscope using a phone',
    short: 'Medical applications where clarity and reliability matter.',
    overview:
      'Healthcare software is used under pressure by people with little time to spare. That makes dependable behaviour, careful testing and clear instructions essential from the first requirement.',
    services: [
      { slug: 'software-development', how: 'Customised medical applications' },
      { slug: 'software-testing', how: 'Functional and mobile application testing' },
      { slug: 'technical-writing', how: 'Clear documentation for the people using the product' },
    ],
  },
  {
    id: 'iot',
    name: 'Internet of Things',
    icon: RadioTower,
    image: 'industry-iot',
    imageAlt: 'Coloured jumper wires connected to a small circuit board',
    short: 'Devices, data and the applications that connect them.',
    overview:
      'A connected product is several products at once: a device, a data service and an application. We bring together the development and quality skills needed to make them work as one.',
    services: [
      { slug: 'software-development', how: 'IoT applications, prototypes and MVPs' },
      { slug: 'software-testing', how: 'Test analysis across device, service and app' },
      { slug: 'staffing-solutions', how: 'Specialist developers for the length of a project' },
    ],
  },
  {
    id: 'banking-finance',
    name: 'Banking & Finance',
    icon: Landmark,
    image: 'industry-finance',
    imageAlt: 'The stone columns of a historic bank building at dusk',
    short: 'Payment journeys and business systems people rely on.',
    overview:
      'Financial services move quickly while expectations of accuracy stay high. We help teams add capacity, build customer-facing applications and prepare people for new processes.',
    services: [
      { slug: 'software-development', how: 'Payment wallets and business-specific applications' },
      { slug: 'software-testing', how: 'Structured quality assurance before release' },
      { slug: 'technical-training', how: 'Compliance and process training' },
    ],
  },
  {
    id: 'education-technology',
    name: 'Education Technology',
    icon: GraduationCap,
    image: 'industry-education',
    imageAlt: 'A student walking between tall library shelves',
    short: 'Learning platforms and the content that fills them.',
    overview:
      'Good learning products need sound software and sound material. Our development, writing and training services meet at that point, so platform and content can be planned together.',
    services: [
      { slug: 'technical-writing', how: 'Education technology content and eBook design' },
      { slug: 'technical-training', how: 'Customised learning solutions' },
      { slug: 'software-development', how: 'Web and mobile learning applications' },
    ],
  },
]
