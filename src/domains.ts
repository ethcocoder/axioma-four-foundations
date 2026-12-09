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
  insights: Array<{ label: string; text: string }>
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
    insights: [
      { label: 'SYMMETRY / CONSERVATION', text: 'Noether’s theorem links continuous symmetries in nature’s laws to conserved quantities. Time symmetry, for example, corresponds to conservation of energy.' },
      { label: 'GRAVITY / GEOMETRY', text: 'In general relativity, gravity is the curvature of spacetime, and freely falling bodies follow its geometry.' },
      { label: 'LIGHT / SPACETIME', text: 'All observers measure the same speed of light in vacuum; this invariance connects their measurements of space and time.' },
    ],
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
    insights: [
      { label: 'CELL / BOUNDARY', text: 'A cell membrane regulates exchange with the surroundings, helping a living system maintain distinct internal conditions.' },
      { label: 'EVOLUTION / CHANGE', text: 'Heritable variation and natural selection can change populations over generations, without any foresight or fixed destination.' },
      { label: 'ECOSYSTEM / NETWORK', text: 'Energy flows through food webs while matter cycles among organisms and their environment.' },
    ],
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
    insights: [
      { label: 'STRUCTURE / PROPERTY', text: 'The same elements can form substances with very different properties when their atoms connect in different arrangements.' },
      { label: 'ACID / BASE', text: 'In the Brønsted–Lowry model, an acid donates a proton and a base accepts one.' },
      { label: 'CATALYST / PATHWAY', text: 'A catalyst offers a reaction pathway with lower activation energy and is not consumed by the overall reaction.' },
    ],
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
    insights: [
      { label: 'PROOF / CONSEQUENCE', text: 'A mathematical proof shows why a statement follows from agreed premises, whether or not it describes a physical object.' },
      { label: 'SYMMETRY / STRUCTURE', text: 'A symmetry is a transformation that preserves the structure being studied.' },
      { label: 'INFINITY / SIZE', text: 'Cantor proved that the real numbers cannot be listed one by one, revealing that some infinities are larger than others.' },
    ],
    color: '#c1b3ff',
    tint: 0xb8a6ff,
  },
]
