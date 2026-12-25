import { services } from './services'

export const mainNav = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services', children: true },
  { label: 'Industries', to: '/industries' },
  { label: 'Contact', to: '/contact' },
]

export const footerNav = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Our Vision', to: '/about#vision' },
      { label: 'Our Mission', to: '/about#mission' },
      { label: 'Core Values', to: '/about#values' },
    ],
  },
  { title: 'Services', links: services.map((s) => ({ label: s.name, to: s.path })) },
  {
    title: 'Explore',
    links: [
      { label: 'Industries', to: '/industries' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]
