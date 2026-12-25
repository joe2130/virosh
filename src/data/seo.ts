// Shared by the client (useSeo) and the build step in vite.config.ts, so keep it free of imports.
export const SITE_URL = 'https://virosh.com'

export interface Seo {
  title: string
  description: string
}

export const seo: Record<string, Seo> = {
  '/': {
    title: 'Virosh Consulting Services | IT Consulting, Staffing & Software Solutions',
    description:
      'Virosh Consulting Services delivers IT staffing, HR services, software development, software testing, technical writing, and customised training solutions.',
  },
  '/about': {
    title: 'About Virosh | Technology, Expertise and People',
    description:
      'Over two decades of IT experience across consulting, talent, software and learning. Read the vision, mission and values behind Virosh Consulting Services.',
  },
  '/services': {
    title: 'IT and Consulting Services | Virosh Consulting Services',
    description:
      'Six connected services: staffing solutions, HR services, software development, software testing, technical writing and technical training.',
  },
  '/services/staffing-solutions': {
    title: 'IT Staffing Solutions | Virosh Consulting Services',
    description:
      'Close technology skill gaps with IT professionals matched to your project requirements, team culture and business objectives, short-term or long-term.',
  },
  '/services/hr-services': {
    title: 'HR Services and Recruitment Outsourcing | Virosh Consulting Services',
    description:
      'Recruitment process outsourcing, onboarding, payroll and benefits administration, records and retention support across the employee lifecycle.',
  },
  '/services/software-development': {
    title: 'Custom Software Development | Virosh Consulting Services',
    description:
      'Web, mobile, cloud and custom software, from prototype and MVP through development, testing, implementation and maintenance.',
  },
  '/services/software-testing': {
    title: 'Software Testing and QA | Virosh Consulting Services',
    description:
      'Functional, web and mobile application testing and quality engineering, with dedicated team or time-and-materials engagement.',
  },
  '/services/technical-writing': {
    title: 'Technical Writing and Documentation | Virosh Consulting Services',
    description:
      'User manuals, product specifications, technical documentation, SEO content, presentations, brochures and eBooks that make complex information clear.',
  },
  '/services/technical-training': {
    title: 'Technical and Corporate Training | Virosh Consulting Services',
    description:
      'Customised corporate training, technical upskilling, product and software training, compliance and leadership development.',
  },
  '/industries': {
    title: 'Industries We Serve | Virosh Consulting Services',
    description:
      'Technology, talent and learning support for retail, automotive, healthcare, IoT, banking and finance, and education technology.',
  },
  '/contact': {
    title: "Contact Virosh | Let's Talk About Your Requirements",
    description:
      'Contact Virosh Consulting Services for sales, HR or technical support enquiries. Tell us what you are looking to achieve.',
  },
}

export const notFoundSeo: Seo = {
  title: 'Page not found | Virosh Consulting Services',
  description: 'This page does not exist. Browse the services offered by Virosh Consulting Services instead.',
}
