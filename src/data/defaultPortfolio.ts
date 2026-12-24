import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  brandName: 'Nitesh',
  fullName: 'Nitesh V.',
  roleLine: 'Product Designer · Full-Stack Engineer',
  location: 'San Francisco, CA',
  availability: 'Open to select advisory and full-time roles in 2027',
  heroHeadline: 'Designing software that feels calm, fast, and clear.',
  heroLead:
    'I partner with product teams to design interfaces, architect durable design systems, and ship high-craft web applications from first sketch to production.',
  heroImageUrl: '/src/assets/images/hero_studio_workspace_1798128250773.jpg',
  heroImageAlt:
    'Minimalist sunlit designer workspace with an aluminum display, ceramic cup, and cobalt-spined sketchbook on a stone desk',
  email: 'hello@nitesh.studio',
  aboutQuote:
    'Good software gets out of the way and lets people think clearly about their work.',
  aboutBio:
    'Over the past six years, I have worked across the boundary between interface design and frontend engineering. I care deeply about typographic hierarchy, crisp interaction feedback, and systems that stay coherent as teams grow.',
  aboutSecondary:
    'Before independent practice, I led design engineering efforts for developer tools and consumer products—pairing user research with production React and TypeScript code so nothing gets lost between mockup and launch.',
  metrics: [
    {
      value: '6+ Years',
      label: 'Design & Engineering',
      detail: 'Product teams & independent practice',
    },
    {
      value: '28',
      label: 'Products Shipped',
      detail: 'Web apps, mobile flows & tooling',
    },
    {
      value: '14M+',
      label: 'Active Users Reached',
      detail: 'Across live consumer & B2B software',
    },
    {
      value: '99.2',
      label: 'Lighthouse Performance',
      detail: 'Median score across recent launches',
    },
  ],
  capabilities: [
    {
      index: '01.',
      title: 'Product Design & Prototyping',
      description:
        'Information architecture, user flows, and high-fidelity interactive prototypes that validate decisions before engineering sprints begin.',
      tools: 'Figma · Interactive Prototypes · Usability Testing',
    },
    {
      index: '02.',
      title: 'Frontend & Full-Stack Engineering',
      description:
        'Production web applications built with accessible semantics, clean component state, fast rendering budgets, and reliable API integrations.',
      tools: 'TypeScript · React · Next.js · Node.js · Tailwind CSS',
    },
    {
      index: '03.',
      title: 'Design Systems & Component Libraries',
      description:
        'Multi-theme token foundations, accessible primitives, usage guidelines, and automated visual documentation that align design and code.',
      tools: 'Design Tokens · Radix · Storybook · WCAG AA',
    },
    {
      index: '04.',
      title: 'Editorial Direction & Motion',
      description:
        'Typographic pairing, art direction, and subtle compositor-first transitions that bring clarity and restraint to marketing and launch sites.',
      tools: 'CSS Motion · Art Direction · Responsive Typography',
    },
  ],
  projects: [
    {
      id: 'meridian-treasury',
      title: 'Meridian Treasury Platform',
      category: 'Product Design',
      year: '2026',
      client: 'Meridian Financial',
      role: 'Lead Product Designer & Engineer',
      timeline: '14 Weeks',
      summary:
        'A calm cash-flow and forecasting workspace that helps finance leads inspect multi-entity liquidity in seconds.',
      challenge:
        'Finance teams were reconciling four separate bank portals and exporting fragile spreadsheets every morning, causing delayed treasury sweeps and frequent reporting errors.',
      approach:
        'Consolidated account positions, scheduled payouts, and variance alerts into a single typographic ledger with keyboard-first navigation and clear tabular numerals. Prototyped directly in React against realistic data volumes.',
      outcome:
        'Cut daily reconciliation time dramatically and reached full adoption across 180 enterprise finance teams within the first quarter post-launch.',
      deliverables: [
        'Product Architecture',
        'Interactive Prototype',
        'React Component Library',
        'Accessibility Audit',
      ],
      imageUrl: '/src/assets/images/project_fintech_app_1798128252874.jpg',
      imageAlt:
        'Silver laptop on a cool gray concrete plinth displaying a minimalist white financial analytics interface with a cobalt accent line',
      featured: true,
      liveUrl: 'https://example.com/meridian',
      repoUrl: 'https://github.com',
      metrics: [
        { label: 'Reconciliation Time', value: '-64% in 3 months' },
        { label: 'Enterprise Adoption', value: '180 Finance Teams' },
        { label: 'Task Completion', value: '98.4% First-Try' },
      ],
    },
    {
      id: 'kilo-audio-controller',
      title: 'Kilo One Reference Interface',
      category: 'Engineering',
      year: '2026',
      client: 'Kilo Acoustics',
      role: 'Design Engineer',
      timeline: '9 Weeks',
      summary:
        'Precision desktop companion app and calibration console for a machined aluminum studio monitor controller.',
      challenge:
        'Audio engineers loved the tactile physical hardware, but the legacy companion software felt cluttered and dropped frame rates during live EQ sweeps.',
      approach:
        'Rebuilt the browser and desktop companion using low-overhead canvas frequency curves, subtle numeric readouts matching the knurled dial markings, and instant keyboard presets.',
      outcome:
        'Achieved smooth 60fps parameter updates while lowering onboarding setup time from twelve minutes to under three minutes.',
      deliverables: [
        'UI & Visual Direction',
        'WebAudio Sync Engine',
        'Preset Management',
        'Desktop Packaging',
      ],
      imageUrl: '/src/assets/images/project_audio_hardware_1798128253726.jpg',
      imageAlt:
        'Machined brushed aluminum audio controller with knurled dials and a subtle cobalt indicator ring resting on slate stone',
      featured: false,
      liveUrl: 'https://example.com/kilo',
      metrics: [
        { label: 'Setup Time', value: '-75% Onboarding' },
        { label: 'Frame Rate', value: '60 fps Live EQ' },
      ],
    },
    {
      id: 'nordic-grid-system',
      title: 'Draft Design System',
      category: 'Design Systems',
      year: '2025',
      client: 'Northwind Software',
      role: 'Systems Architect',
      timeline: '12 Weeks',
      summary:
        'A unified token architecture and 48 accessible React primitives serving three web products in light and dark modes.',
      challenge:
        'Rapid product growth left three engineering squads maintaining divergent button styles, inconsistent contrast ratios, and duplicated modal code.',
      approach:
        'Audited every production surface, established a strict 60-30-10 neutral-to-accent token scale, and shipped zero-runtime CSS variable themes paired with keyboard-tested React components.',
      outcome:
        'Reduced UI regression tickets in half and accelerated feature handoff across 22 engineers and 6 product designers.',
      deliverables: [
        'Color & Type Tokens',
        '48 React Primitives',
        'WCAG AA Documentation',
        'Migration Playbook',
      ],
      imageUrl: '/src/assets/images/project_design_system_1798128254957.jpg',
      imageAlt:
        'Overhead flat-lay of architectural grid specimen cards in white, graphite, and cobalt blue alongside a silver ruler and drafting pen',
      featured: false,
      liveUrl: 'https://example.com/draft-ds',
      repoUrl: 'https://github.com',
      metrics: [
        { label: 'UI Regressions', value: '-52% Year-over-Year' },
        { label: 'Component Reuse', value: '91% Across Apps' },
      ],
    },
    {
      id: 'wayline-transit',
      title: 'Wayline Urban Transit',
      category: 'Product Design',
      year: '2025',
      client: 'Civic Mobility Lab',
      role: 'Principal Designer',
      timeline: '10 Weeks',
      summary:
        'A stripped-back mobile route companion designed for one-handed glanceability during crowded rail transfers.',
      challenge:
        'Existing transit apps buried departure countdowns under banner ads, multi-color clutter, and dense map pins that were hard to read while walking.',
      approach:
        'Stripped the map back to soft neutral geometry with a single cobalt active route line, large tabular arrival times, and high-contrast transfer cues legible in bright sunlight.',
      outcome:
        'Piloted with 45,000 daily commuters across two metro corridors with a marked improvement in rider confidence ratings.',
      deliverables: [
        'Field Research',
        'Mobile UI System',
        'Accessibility Contrast Pass',
        'Launch Website',
      ],
      imageUrl: '/src/assets/images/project_mobile_transit_1798128253663.jpg',
      imageAlt:
        'Matte-black smartphone resting on limestone slab displaying a minimal city transit map with a single cobalt blue route line',
      featured: false,
      liveUrl: 'https://example.com/wayline',
      metrics: [
        { label: 'Pilot Riders', value: '45,000 Commuters' },
        { label: 'Glance Time', value: '1.8 sec Avg Check' },
      ],
    },
    {
      id: 'helvetia-pavilion',
      title: 'Kunsthalle Digital Archive',
      category: 'Brand & Visual',
      year: '2024',
      client: 'Kunsthalle Contemporary',
      role: 'Creative Direction & Engineering',
      timeline: '8 Weeks',
      summary:
        'An editorial exhibition monograph and searchable archive translating architectural calm into a fast web experience.',
      challenge:
        'The museum wanted its decade-long exhibition history to feel like walking through a sunlit gallery rather than browsing a cramped database.',
      approach:
        'Paired wide generous whitespace, Fraunces editorial titles, and instant keyboard-navigable lightbox viewing with progressive image loading.',
      outcome:
        'Doubled average session reading time and increased online exhibition catalogue requests during the autumn opening.',
      deliverables: [
        'Editorial Art Direction',
        'Archive Search & Filters',
        'Exhibition Monograph Templates',
        'CMS Integration',
      ],
      imageUrl: '/src/assets/images/project_creative_web_1798128253696.jpg',
      imageAlt:
        'Serene contemporary art gallery atrium with sculptural curved white walls and skylight beams across polished stone',
      featured: true,
      liveUrl: 'https://example.com/archive',
      metrics: [
        { label: 'Avg Session Time', value: '+112% vs Prior Site' },
        { label: 'Catalogue Requests', value: '+48% Opening Month' },
      ],
    },
  ],
  experience: [
    {
      id: 'exp-1',
      period: '2024 — Present',
      role: 'Independent Product Designer & Engineer',
      company: 'Studio Practice',
      location: 'San Francisco, CA',
      impact:
        'Partnering with early-stage and growth software teams to ship flagship web apps, design systems, and marketing sites.',
    },
    {
      id: 'exp-2',
      period: '2022 — 2024',
      role: 'Staff Design Engineer',
      company: 'Northwind Software',
      location: 'San Francisco, CA',
      impact:
        'Architected the company-wide React design system adopted by 22 engineers, reducing UI defect rates by 52%.',
    },
    {
      id: 'exp-3',
      period: '2020 — 2022',
      role: 'Senior Product Designer',
      company: 'Harbor Labs',
      location: 'New York, NY',
      impact:
        'Led end-to-end redesign of the core collaboration workspace, lifting weekly active team retention by 19%.',
    },
    {
      id: 'exp-4',
      period: '2018 — 2020',
      role: 'Frontend Engineer',
      company: 'Fieldwork Digital',
      location: 'Seattle, WA',
      impact:
        'Built responsive editorial sites and interactive data visualizations for cultural institutions and consumer brands.',
    },
  ],
  testimonial: {
    quote:
      'Rarely do you find someone who can rethink a complex workflow in the morning and ship clean, accessible React code by the afternoon. Our launch timeline moved up by a full month.',
    author: 'Hannah Lindholm',
    role: 'VP of Product',
    company: 'Meridian Financial',
  },
  recognition: [
    {
      year: '2026',
      title: 'Site of the Day — Editorial Craft',
      issuer: 'Web Design Index',
    },
    {
      year: '2025',
      title: 'Open Source Design Systems Honor',
      issuer: 'UI Craft Annual',
    },
    {
      year: '2024',
      title: 'Best Cultural Archive Experience',
      issuer: 'Digital Exhibition Awards',
    },
  ],
  socials: [
    { label: 'GitHub', url: 'https://github.com' },
    { label: 'LinkedIn', url: 'https://linkedin.com' },
    { label: 'X / Twitter', url: 'https://x.com' },
    { label: 'Dribbble', url: 'https://dribbble.com' },
  ],
};
