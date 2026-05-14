export type StoryChapter = {
  eyebrow: string;
  title: string;
  body: string;
  metric: string;
  media: string;
  mediaAlt: string;
  alignment: 'left' | 'right' | 'center';
};

export type Project = {
  id: string;
  name: string;
  category: string;
  thesis: string;
  services: string[];
  outcome: string;
  stat: string;
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  imageSurface?: 'dark' | 'light';
  video?: string;
  deployUrl?: string;
};

export const storyChapters: StoryChapter[] = [
  {
    eyebrow: '00 / Signal',
    title: 'Digital credibility, staged like evidence.',
    body: 'Demo Lab turns project visuals, screenshots, proposals, and brand systems into a controlled first impression for serious buyers.',
    metric: 'Expo mode / guided scroll',
    media: './demo-lab/brand-hero.jpg',
    mediaAlt: 'Demo Lab brand system board with dark editorial website mockup',
    alignment: 'left',
  },
  {
    eyebrow: '01 / The gap',
    title: 'Credible in person. Questioned online.',
    body: 'The first chapter names the tension: good businesses often earn trust face to face, then lose momentum at the last click.',
    metric: 'Trust before the call',
    media: './demo-lab/brochure-mockup.jpg',
    mediaAlt: 'Demo Lab tri-fold brochure mockup on a table',
    alignment: 'right',
  },
  {
    eyebrow: '02 / The system',
    title: 'A portfolio should feel engineered, not arranged.',
    body: 'Screens are sequenced as a visual argument: positioning, interface, collateral, proof, and the path from first impression to qualified inquiry.',
    metric: 'Story first / browse second',
    media: './demo-lab/system-board.jpg',
    mediaAlt: 'Demo Lab system board showing interface, metrics, tokens, and layout details',
    alignment: 'left',
  },
  {
    eyebrow: '03 / Proof',
    title: 'One project per beat. No visual pileups.',
    body: 'The installation shows fewer assets with more authority: full-screen mockups, cropped interface details, quiet metrics, and deliberate pauses.',
    metric: '18-28 curated assets',
    media: './demo-lab/collateral-board.jpg',
    mediaAlt: 'Demo Lab collateral board with website, proposal, card, email, social, and analytics examples',
    alignment: 'center',
  },
  {
    eyebrow: '04 / Unlock',
    title: 'When the story lands, the wall opens.',
    body: 'After the guided sequence, the experience shifts into a tactile project browser built for the tablet monitor or a close-up conversation.',
    metric: 'Browse mode unlocked',
    media: './demo-lab/applications-board.jpg',
    mediaAlt: 'Demo Lab application board showing web, mobile, slides, social, expo, and business collateral',
    alignment: 'right',
  },
];

export const projects: Project[] = [
  {
    id: 'strictly-business',
    name: 'Strictly Business LLC',
    category: 'General contractor / developer web presence',
    thesis: 'A contractor and developer presence shaped to make a local operator feel established, organized, and ready for serious conversations.',
    services: ['Positioning', 'Website design', 'Responsive build', 'Trust architecture'],
    outcome: 'The site gives prospects a cleaner read on capability, service area, and credibility before the first call.',
    stat: 'Credibility rebuild',
    image: './demo-lab/strictlyBusinessHero.png',
    imageAlt: 'Strictly Business LLC website screenshot for a general contractor and developer',
    imageFit: 'contain',
    imageSurface: 'dark',
    video: './demo-lab/strictly-business-preview.mp4',
  },
  {
    id: 'satchel-howard',
    name: 'Satchel Howard',
    category: 'Mortgage lender digital credibility site',
    thesis: 'A refined mortgage-lender experience built for a regulated, high-consideration decision where trust has to arrive before the form.',
    services: ['Message hierarchy', 'Landing page', 'Conversion path', 'Visual direction'],
    outcome: 'The experience frames lending as calm, personal, and professional instead of noisy or transactional.',
    stat: 'Trust-led conversion',
    image: './demo-lab/Section2.png',
    imageAlt: 'Satchel Howard mortgage lender website screenshot',
    imageFit: 'contain',
    imageSurface: 'dark',
    video: './demo-lab/satchel-howard-preview.mp4',
  },
  {
    id: 'site-visit-intelligence',
    name: 'Site Visit Intelligence',
    category: 'Operational field tool for Unshakeable Builders',
    thesis: 'A web app for capturing site notes, photos, comparisons, and summaries so field information can move with less friction.',
    services: ['Product UX', 'Offline flow', 'Photo capture', 'Sync system'],
    outcome: 'This project shows Demo Lab can build internal tools and operational systems, not only public-facing websites.',
    stat: 'Tool, not brochure',
    image: './demo-lab/site-visit-tool.png',
    imageAlt: 'Site Visit Intelligence staged product board for Unshakeable Builders',
    imageFit: 'contain',
    imageSurface: 'dark',
    deployUrl: 'https://site-visit-intelligence.bolt.host',
  },
  {
    id: 'raventone-infrastructure',
    name: 'Raventone Infrastructure',
    category: 'Government contractor brand system concept',
    thesis: 'A spec identity system for a contractor that needs to look credible before an RFP review, partner meeting, or institutional introduction.',
    services: ['Brand system', 'Capability statement', 'Proposal deck', 'Web hero'],
    outcome: 'The concept signals high-ticket, government-adjacent presentation without claiming an official public-sector engagement.',
    stat: 'Spec identity system',
    image: './demo-lab/raventone.png',
    imageAlt: 'Raventone Infrastructure concept brand system board',
    imageFit: 'contain',
    imageSurface: 'light',
  },
];

export const proofMetrics = [
  { label: 'Featured stories', value: '04' },
  { label: 'Industry lanes', value: '04' },
  { label: 'Scroll chapters', value: '05' },
  { label: 'Browse states', value: '04' },
];
