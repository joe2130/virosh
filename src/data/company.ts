import green from '@/assets/logo/figure-green.webp'
import light from '@/assets/logo/figure-light.webp'
import red from '@/assets/logo/figure-red.webp'
import yellow from '@/assets/logo/figure-yellow.webp'

export const company = {
  name: 'Virosh Consulting Services',
  tagline: 'You Think... We Do IT !!',
  vision: 'Realizing success for you through innovation and partnership.',
  mission:
    'To power prosperity for our clients through high-quality, cost-effective, and innovative solutions built on deep expertise and industry knowledge.',
}

/** The logo is four figures around one centre; each stands for one core value.
 *  `turn` stands the figure upright; on hover it returns to its angle in the logo. */
export const values = [
  { name: 'Ambition', text: 'Aim higher for every client, and keep raising the standard.', figure: yellow, turn: 0 },
  { name: 'Delivering on Commitments', text: 'Say what we will do, then do it.', figure: green, turn: -78 },
  { name: 'Trust and Transparency', text: 'Work in the open, so there are no surprises.', figure: red, turn: 98 },
  { name: 'Integrity Above Everything', text: 'Do the right thing, even when it is the harder thing.', figure: light, turn: 180 },
]

export const contacts = [
  { label: 'Sales enquiries', email: 'sales@virosh.com', note: 'New projects, staffing and services' },
  { label: 'HR enquiries', email: 'hr@virosh.com', note: 'Careers and HR-related questions' },
  { label: 'Technical support', email: 'techsupport@virosh.com', note: 'Help with existing work' },
]
