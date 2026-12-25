import { BriefcaseBusiness, Code2, FileText, GraduationCap, ShieldCheck, Users, type LucideIcon } from 'lucide-react'

export type ServiceSlug =
  | 'staffing-solutions'
  | 'hr-services'
  | 'software-development'
  | 'software-testing'
  | 'technical-writing'
  | 'technical-training'

export interface Service {
  slug: ServiceSlug
  path: string
  number: string
  name: string
  icon: LucideIcon
  /** One line for the mega-menu. */
  short: string
  /** Card copy. */
  summary: string
  image: string
  imageAlt: string
  related: ServiceSlug[]
}

const define = (s: Omit<Service, 'path'>): Service => ({ ...s, path: `/services/${s.slug}` })

export const services: Service[] = [
  define({
    slug: 'staffing-solutions',
    number: '01',
    name: 'Staffing Solutions',
    icon: Users,
    short: 'IT professionals matched to your team',
    summary:
      'Connect with skilled IT professionals who align with your technical requirements, team structure, and business goals.',
    image: 'service-staffing',
    imageAlt: 'A project team working on laptops around a shared wooden table',
    related: ['hr-services', 'software-development', 'technical-training'],
  }),
  define({
    slug: 'hr-services',
    number: '02',
    name: 'HR Services',
    icon: BriefcaseBusiness,
    short: 'Support across the employee lifecycle',
    summary: 'Support your workforce through recruitment, employee lifecycle management, and tailored HR solutions.',
    image: 'service-hr',
    imageAlt: 'Two colleagues in conversation across a table, one gesturing beside an open laptop',
    related: ['staffing-solutions', 'technical-training', 'technical-writing'],
  }),
  define({
    slug: 'software-development',
    number: '03',
    name: 'Software Development',
    icon: Code2,
    short: 'Web, mobile, cloud and custom software',
    summary: 'Transform ideas into reliable web, mobile, cloud, and customised software applications.',
    image: 'service-development',
    imageAlt: 'A laptop in a dark room showing two panes of source code',
    related: ['software-testing', 'staffing-solutions', 'technical-writing'],
  }),
  define({
    slug: 'software-testing',
    number: '04',
    name: 'Software Testing',
    icon: ShieldCheck,
    short: 'Structured quality assurance',
    summary:
      'Improve software quality, reliability, and user experience through structured quality assurance and testing.',
    image: 'service-testing',
    imageAlt: 'An engineer working at a laptop surrounded by test equipment',
    related: ['software-development', 'technical-writing', 'staffing-solutions'],
  }),
  define({
    slug: 'technical-writing',
    number: '05',
    name: 'Technical Writing',
    icon: FileText,
    short: 'Documentation and product content',
    summary:
      'Make complex information accessible through clear documentation, product content, and technical communication.',
    image: 'service-writing',
    imageAlt: 'Close view of a fountain pen writing on lined paper',
    related: ['technical-training', 'software-development', 'software-testing'],
  }),
  define({
    slug: 'technical-training',
    number: '06',
    name: 'Technical Training',
    icon: GraduationCap,
    short: 'Customised learning for teams',
    summary: 'Develop capabilities and equip teams with practical knowledge through customised learning experiences.',
    image: 'service-training',
    imageAlt: 'Two people learning together at a computer in a shared workspace',
    related: ['hr-services', 'technical-writing', 'staffing-solutions'],
  }),
]

export const getService = (slug: ServiceSlug) => services.find((s) => s.slug === slug)!
