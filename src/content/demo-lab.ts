export type StoryChapter = {
  eyebrow: string;
  title: string;
  body: string;
  metric: string;
  media: string;
  mediaAlt: string;
  mediaFit?: 'cover' | 'contain';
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
  assetUrl?: string;
  assetLabel?: string;
  disclaimer?: string;
};

export const storyChapters: StoryChapter[] = [
  {
    eyebrow: '01 / Operational reality',
    title: 'Work gets harder when information is disconnected.',
    body: 'Updates spread across spreadsheets, inboxes, shared drives, and individual memory make it difficult to see the full operational picture.',
    metric: 'See the whole operation',
    media: './demo-lab/site-visit-tool.png',
    mediaAlt: 'Operational field tool showing connected site records and reporting',
    mediaFit: 'contain',
    alignment: 'left',
  },
  {
    eyebrow: '02 / Understand',
    title: 'We learn the operation before recommending software.',
    body: 'Demo Lab interviews the people doing the work, maps the current process, and identifies friction, risk, and unnecessary handoffs.',
    metric: 'People, process, purpose',
    media: './demo-lab/assessment-framework.png',
    mediaAlt: 'Demo Lab assessment framework from operations assessment through implementation roadmap',
    mediaFit: 'contain',
    alignment: 'right',
  },
  {
    eyebrow: '03 / Connect',
    title: 'Practical software connects the work.',
    body: 'A useful internal system brings field activity, office responsibilities, documents, deadlines, and management visibility into one dependable workflow.',
    metric: 'Field to office',
    media: './demo-lab/readiness-overview.jpg',
    mediaAlt: 'Capital Project Readiness Hub overview showing project readiness and parcel status',
    mediaFit: 'contain',
    alignment: 'left',
  },
  {
    eyebrow: '04 / Inform',
    title: 'Better reporting starts before the report.',
    body: 'Clear reporting depends on complete, current operational records. The system organizes the evidence so leaders can make better-informed decisions.',
    metric: 'Records to decisions',
    media: './demo-lab/executive-reporting.jpg',
    mediaAlt: 'Executive reporting view summarizing readiness, risk, deadlines, and required decisions',
    mediaFit: 'contain',
    alignment: 'center',
  },
  {
    eyebrow: '05 / Continue',
    title: 'Build. Train. Support. Improve.',
    body: 'Implementation continues through user training, documentation, adoption support, maintenance, and measured improvement after rollout.',
    metric: 'Beyond deployment',
    media: './demo-lab/training-guide-cover.png',
    mediaAlt: 'Capital Project Readiness Hub user training guide cover',
    mediaFit: 'contain',
    alignment: 'right',
  },
];

export const projects: Project[] = [
  {
    id: 'capital-project-readiness-hub',
    name: 'Capital Project Readiness Hub',
    category: 'Public utility operations / representative prototype',
    thesis: 'A field-to-office operational system connecting parcel acquisition, documents, readiness conditions, deadlines, responsibilities, and management reporting.',
    services: ['Operational discovery', 'Domain modeling', 'Workflow design', 'Executive reporting'],
    outcome: 'Sixteen representative parcel records across four construction segments support a complete readiness story, including a field update that changes project conditions and reporting.',
    stat: '16 parcels / 4 segments',
    image: './demo-lab/readiness-overview.jpg',
    imageAlt: 'Capital Project Readiness Hub project overview',
    imageFit: 'contain',
    imageSurface: 'dark',
    disclaimer: 'Representative prototype · Sample operational data',
  },
  {
    id: 'assessment-framework',
    name: 'Demo Lab Assessment Framework',
    category: 'Discovery and solution planning',
    thesis: 'A structured approach for understanding an organization, mapping how work happens today, and determining which improvements deserve investment.',
    services: ['Stakeholder interviews', 'Workflow mapping', 'Friction inventory', 'Opportunity prioritization'],
    outcome: 'The assessment can recommend software, a process change, better use of an existing system, or a phased combination. The goal is the right intervention, not software for its own sake.',
    stat: 'Assess before building',
    image: './demo-lab/assessment-framework.png',
    imageAlt: 'Eight-step Demo Lab assessment framework and its outputs',
    imageFit: 'contain',
    imageSurface: 'light',
  },
  {
    id: 'implementation-support',
    name: 'Implementation & Support',
    category: 'Training, adoption, and continuity',
    thesis: 'A software handoff is not complete when the code deploys. Employees need clear training, usable documentation, rollout support, and a dependable path for continued improvement.',
    services: ['User training', 'Digital documentation', 'Rollout support', 'Maintenance and improvement'],
    outcome: 'The Capital Project Readiness Hub includes a finished 32-page user training guide covering roles, day-to-day workflows, field updates, reporting, document handling, and support procedures.',
    stat: '32-page user guide',
    image: './demo-lab/training-guide-cover.png',
    imageAlt: 'Cover of the Capital Project Readiness Hub digital user training guide',
    imageFit: 'contain',
    imageSurface: 'dark',
    assetUrl: './demo-lab/capital-project-readiness-hub-user-training-guide.pdf',
    assetLabel: 'Open the digital training manual',
    disclaimer: 'Representative prototype · Sample operational data',
  },
  {
    id: 'site-visit-intelligence',
    name: 'Site Visit Intelligence',
    category: 'Operational field tool',
    thesis: 'A web application for capturing site notes, photos, comparisons, and summaries so field information can move with less friction.',
    services: ['Product UX', 'Offline workflow', 'Photo capture', 'Information handoff'],
    outcome: 'The concept demonstrates how a focused internal tool can replace disconnected notes and create a more reliable record for field and office teams.',
    stat: 'Field records, connected',
    image: './demo-lab/site-visit-tool.png',
    imageAlt: 'Site Visit Intelligence operational field tool',
    imageFit: 'contain',
    imageSurface: 'dark',
    assetUrl: 'https://site-visit-intelligence.bolt.host',
    assetLabel: 'Launch Site Visit Intelligence',
  },
];

export const capabilitySteps = [
  { label: 'Discover the operation', value: '01' },
  { label: 'Design the right intervention', value: '02' },
  { label: 'Build the working system', value: '03' },
  { label: 'Train, support, and improve', value: '04' },
];
