import { SkillItem, Milestone, ProjectItem } from './types';

export const PERSONAL_INFO = {
  name: 'Umesh Besta',
  title: 'Premium Web Designer & UI/UX Expert',
  tagline: 'Designing Modern Websites That Convert Visitors Into Clients',
  intro: 'I craft futuristic, high-converting digital experiences that blend aesthetic beauty with psychological flow. By combining advanced visual artistry and technical precision, I help premium brands stand out and scale.',
  philosophy: 'Great web design is not just about aesthetics; it is about invisible friction reduction. I design websites that act as 24/7 hyper-efficient conversion machines, matching technical performance with cinematic artistry.',
  email: 'umeshbesta.design@gmail.com',
  whatsapp: '+919876543210', // customized placeholder
  github: 'https://github.com/umeshbesta',
  linkedin: 'https://linkedin.com/in/umeshbesta',
  location: 'Bangalore, India',
  whatsappUrl: 'https://wa.me/919876543210?text=Hi%20Umesh,%20I\'d%20love%20to%20discuss%20a%20project!'
};

export const STATS = [
  { value: '85+', label: 'Projects Completed' },
  { value: '50+', label: 'Happy Clients' },
  { value: '6+', label: 'Years Experience' },
  { value: '99%', label: 'Client Satisfaction' }
];

export const SKILLS_DATA: SkillItem[] = [
  // Design Category
  { name: 'Web Design', category: 'design', percentage: 96, iconName: 'Palette', color: '#a855f7' },
  { name: 'UI Design', category: 'design', percentage: 94, iconName: 'Laptop', color: '#c084fc' },
  { name: 'UX Design', category: 'design', percentage: 90, iconName: 'Compass', color: '#8b5cf6' },
  { name: 'Wireframing', category: 'design', percentage: 92, iconName: 'Workflow', color: '#6366f1' },
  { name: 'Prototyping', category: 'design', percentage: 95, iconName: 'Maximize2', color: '#a855f7' },

  // Frontend Category
  { name: 'HTML5 & CSS3', category: 'frontend', percentage: 95, iconName: 'Code2', color: '#06b6d4' },
  { name: 'JavaScript', category: 'frontend', percentage: 90, iconName: 'Cpu', color: '#3b82f6' },
  { name: 'React.js', category: 'frontend', percentage: 88, iconName: 'Layers', color: '#60a5fa' },
  { name: 'Tailwind CSS', category: 'frontend', percentage: 95, iconName: 'Zap', color: '#06b6d4' },

  // Tools Category
  { name: 'Figma', category: 'tools', percentage: 98, iconName: 'PenTool', color: '#f43f5e' },
  { name: 'Adobe Photoshop', category: 'tools', percentage: 88, iconName: 'Component', color: '#3b82f6' },
  { name: 'Adobe Illustrator', category: 'tools', percentage: 85, iconName: 'Feather', color: '#f59e0b' },
  { name: 'VS Code', category: 'tools', percentage: 92, iconName: 'Terminal', color: '#10b981' },
  { name: 'GitHub', category: 'tools', percentage: 85, iconName: 'GitBranch', color: '#64748b' }
];

export const MILESTONES: Milestone[] = [
  {
    year: '2024 - PRESENT',
    role: 'Lead Web Designer & UI Expert',
    company: 'Nexus Creative Studio',
    description: 'Spearheading design direction for high-paying international clients. Developed core responsive design systems resulting in average conversions spikes of 40%.',
    tags: ['Art Direction', 'SaaS Dashboards', 'Figma Systems', 'React Frameworks']
  },
  {
    year: '2022 - 2024',
    role: 'Senior UI/UX Design Specialist',
    company: 'Vanguard Digital Solutions',
    description: 'Designed premium B2B websites and mobile-first products. Championed design sprints and conducted comprehensive user journey optimization tests.',
    tags: ['Conversion Psychology', 'High-Fidelity Prototyping', 'E-Commerce']
  },
  {
    year: '2020 - 2022',
    role: 'Creative Web Designer',
    company: 'Quantum Tech Labs',
    description: 'Crafted fast-loading high-engagement landing pages and bespoke brand websites. Partnered with engineers to build pixel-perfect React Tailwind components.',
    tags: ['Web Design', 'Interaction Design', 'CSS Grid Animations']
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'luxury-aurora',
    title: 'Aurora E-Commerce',
    category: 'E-Commerce Web Design',
    description: 'A luxurious interactive timepiece brand store featuring smooth visual parallax effects, 3D orbits, and copper-purple aesthetic transitions.',
    image: '/src/assets/images/project_luxury_1781176585521.png',
    tags: ['Figma Mastery', 'Brand System', 'Conversion Flow'],
    link: '#/contact',
    metrics: '+45% Retention'
  },
  {
    id: 'syndic-ai',
    title: 'Syndic SaaS Platform',
    category: 'Cloud SaaS Dashboard',
    description: 'A complex data-visualization cockpit featuring cyberglass UI cards, glowing analytical charts, and optimized workflow structures.',
    image: '/src/assets/images/project_dashboard_1781176601727.png',
    tags: ['UI/UX Architecting', 'Tailwind', 'Interactive Widgets'],
    link: '#/contact',
    metrics: '+180% Engagement'
  },
  {
    id: 'meta-verse',
    title: 'Xenon Hologram Hub',
    category: 'Creative Brand Portfolio',
    description: 'A spatial brand platform crafted for a modern metaverse gaming enterprise, combining layout audacity and sleek light-saber glows.',
    image: 'https://picsum.photos/seed/xenon/800/450',
    tags: ['Web Design', '3D Layout', 'React'],
    link: '#/contact',
    metrics: 'Featured on CSSDesign'
  }
];

export const TESTIMONIALS = [
  {
    quote: "Umesh transformed our digital branding completely. His approach is client-centric, futuristic, and highly structured. Our signups spiked by 50% within weeks.",
    author: "Elena Rostov",
    company: "Sovereign AI Founder",
    role: "CEO & Founder"
  },
  {
    quote: "He is that rare 1% designer who understands conversion psychology as deeply as pure aesthetic. An absolute stellar asset for high-value brands.",
    author: "Devon Vance",
    company: "Aetherial Horizon Group",
    role: "Marketing Director"
  }
];

export const WHY_CHOOSE_ME = [
  {
    title: 'Conversion-Focused Philosophy',
    description: 'Every layout node, spacing tier, and interactive prompt is calculated to guide clients toward purchase or bookings, turning attention into high margins.'
  },
  {
    title: 'Futuristic Aesthetic Superiority',
    description: 'Position your brand in a premium futuristic light. Stand out from copycats with bespoke web design layers.'
  },
  {
    title: 'Fluid Responsive Mastery',
    description: 'Adaptive designs that maintain high-end polish from watches and mobile phones to 4K ultra-wide monitors.'
  },
  {
    title: 'Brisk & Flawless Sync',
    description: 'Transparent communication, reliable updates, and prompt expert execution. Zero fluff, pure high-value partnership.'
  }
];
