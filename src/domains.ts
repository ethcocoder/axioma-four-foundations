export type DomainId = 'physics' | 'biology' | 'chemistry' | 'mathematics'

export interface Domain {
  id: DomainId
  index: string
  subject: string
  title: string
  epithet: string
  thesis: string
  description: string
  facets: string[]
  color: string
  tint: number
}

export const domains: Domain[] = [
  {
    id: 'physics',
    index: '01',
    subject: 'Physics',
    title: 'The Law',
    epithet: 'What makes change consistent',
    thesis: 'Before anything moves, there is a relation that lets it move.',
    description:
      'Physics is the order linking space and time, matter and energy, motion and force. The Law is that consistency made present: not a hand that moves the cosmos, but the structure that makes motion, change, and cause possible.',
    facets: ['SPACE / TIME', 'MATTER / ENERGY', 'MOTION / FORCE'],
    color: '#9ce9ff',
    tint: 0x92e8ff,
  },
  {
    id: 'biology',
    index: '02',
    subject: 'Biology',
    title: 'The Living',
    epithet: 'What holds itself together',
    thesis: 'Life is matter organized to keep becoming.',
    description:
      'Biology is life’s organization—from cells to ecosystems. The Living takes form wherever matter maintains itself, responds to its surroundings, reproduces, and changes across generations. It is not a single creature; it is the possibility of living order.',
    facets: ['CELLS', 'ORGANISMS', 'ECOSYSTEMS'],
    color: '#c8f28b',
    tint: 0xc5f48f,
  },
  {
    id: 'chemistry',
    index: '03',
    subject: 'Chemistry',
    title: 'The Bond',
    epithet: 'What matter can become',
    thesis: 'When matter meets matter, new possibilities take shape.',
    description:
      'Chemistry is the composition and transformation of matter through interactions between atoms and molecules. The Bond exists in those relations: elements join, rearrange, and gain properties that were not present in isolation.',
    facets: ['ATOMS', 'MOLECULES', 'REACTIONS'],
    color: '#ffb38f',
    tint: 0xffa981,
  },
  {
    id: 'mathematics',
    index: '04',
    subject: 'Mathematics',
    title: 'The Pattern',
    epithet: 'What can be related',
    thesis: 'Some structures hold, whether or not the universe contains them.',
    description:
      'Mathematics is the abstract world of quantity, shape, structure, and relation. The Pattern is not a force making nature obey; it is a realm of forms that can be explored in its own right, and can also describe patterns found in nature.',
    facets: ['NUMBER', 'SHAPE', 'STRUCTURE'],
    color: '#c1b3ff',
    tint: 0xb8a6ff,
  },
]
