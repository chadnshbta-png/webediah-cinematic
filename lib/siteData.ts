export const SERVICES = [
  {
    id: 'cloud',
    icon: '☁',
    title: 'Hosting & Cloud Services',
    description:
      'High-performance cloud hosting with auto-scaling, global CDN, DDoS protection, and 99.99% uptime SLA for mission-critical applications.',
    color: 'neon' as const,
  },
  {
    id: 'web',
    icon: '💻',
    title: 'Web Apps Development',
    description:
      'Custom web applications built with React, Next.js, and Node.js — engineered for performance, scalability, and stunning user experience.',
    color: 'purple' as const,
  },
  {
    id: 'ecommerce',
    icon: '🛒',
    title: 'Ecommerce Apps Development',
    description:
      'End-to-end ecommerce platforms with advanced product management, payment gateways, inventory systems, and conversion-optimized storefronts.',
    color: 'cyan' as const,
  },
  {
    id: 'seo',
    icon: '📈',
    title: 'SEO & Digital Marketing',
    description:
      'Data-driven SEO strategies, PPC campaigns, social media marketing, and content creation that drives qualified traffic and measurable ROI.',
    color: 'neon' as const,
  },
  {
    id: 'mobile',
    icon: '📱',
    title: 'Mobile Apps Development',
    description:
      'Native iOS and Android applications with cross-platform React Native solutions delivering seamless experiences across all devices.',
    color: 'purple' as const,
  },
  {
    id: 'security',
    icon: '🛡',
    title: 'Technical Support & Security',
    description:
      '24/7 expert support, proactive security monitoring, penetration testing, and rapid incident response to keep your systems protected.',
    color: 'cyan' as const,
  },
] as const;

export const PROCESS_STEPS = [
  {
    id: 'analysis',
    number: '01',
    title: 'Analysis & Information Gathering',
    description:
      'We begin with deep discovery sessions to understand your business goals, technical requirements, target audience, and competitive landscape. Every decision is informed by data and aligned with your vision.',
    tags: ['Discovery', 'Requirements', 'Strategy', 'Research'],
    color: 'neon' as const,
  },
  {
    id: 'design',
    number: '02',
    title: 'Design & Planning',
    description:
      "Our creative team crafts stunning visual systems and UX architectures. We prototype, iterate, and validate every design decision before a single line of code is written — ensuring a flawless final product.",
    tags: ['UI/UX Design', 'Prototyping', 'Architecture', 'Roadmap'],
    color: 'purple' as const,
  },
  {
    id: 'coding',
    number: '03',
    title: 'Implementing & Coding',
    description:
      'Elite engineers build your solution with clean, scalable, and maintainable code. Rigorous testing, CI/CD pipelines, and quality gates ensure every deployment is production-ready and performant.',
    tags: ['Development', 'QA Testing', 'Deployment', 'Launch'],
    color: 'cyan' as const,
  },
] as const;

export const PARTNERS = [
  'Urnammu',
  'ITGS',
  'NovaTech',
  'CloudAxis',
  'DataStream',
  'PixelCore',
  'Synapse AI',
  'Orbitz',
  'Nexus Labs',
  'Quantum IO',
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Webediah transformed our entire digital presence. The cloud infrastructure they built handles millions of requests seamlessly. Their team's expertise and dedication to excellence is unmatched in the industry.",
    name: 'James Mitchell',
    role: 'CTO, TechVenture Inc.',
    initials: 'JM',
    gradient: 'from-purple to-neon',
  },
  {
    id: 2,
    quote:
      'From concept to launch in 8 weeks. Webediah delivered an ecommerce platform that exceeded every expectation. Revenue increased 340% in the first quarter after launch. Simply phenomenal work.',
    name: 'Sarah Al-Rashid',
    role: 'Founder, LuxeCommerce',
    initials: 'SA',
    gradient: 'from-neon to-cyan',
  },
  {
    id: 3,
    quote:
      'The mobile app Webediah built for us has 4.9 stars in both app stores. The UX is flawless, performance is incredible, and their ongoing support is why we keep coming back for every new project.',
    name: 'Kevin Park',
    role: 'Product Director, Orbitz',
    initials: 'KP',
    gradient: 'from-cyan to-purple',
  },
  {
    id: 4,
    quote:
      "Their SEO and digital marketing campaigns drove a 5x increase in organic traffic within 6 months. The ROI has been extraordinary. Webediah doesn't just deliver results — they overdeliver every time.",
    name: 'Maria Novak',
    role: 'Marketing VP, DataStream',
    initials: 'MN',
    gradient: 'from-purple to-neon',
  },
  {
    id: 5,
    quote:
      'Security was our top concern. Webediah implemented enterprise-grade protection that has given us complete peace of mind. Zero breaches, zero downtime. Their 24/7 support is truly world-class.',
    name: 'David Kim',
    role: 'CISO, Nexus Labs',
    initials: 'DK',
    gradient: 'from-neon to-purple',
  },
] as const;

export const PRICING_PLANS = [
  {
    id: 'basic',
    name: 'Basic Plan',
    price: '$299',
    period: '/month · billed monthly',
    popular: false,
    features: [
      'Shared cloud hosting',
      'Up to 5 pages website',
      'SSL certificate included',
      'Basic SEO setup',
      'Email support',
      'Monthly backups',
    ],
    cta: 'Get Started',
  },
  {
    id: 'professional',
    name: 'Professional Plan',
    price: '$799',
    period: '/month · billed monthly',
    popular: true,
    features: [
      'Dedicated cloud server',
      'Custom web application',
      'Advanced SEO & analytics',
      'Mobile app (1 platform)',
      'Priority support 24/7',
      'Daily backups & monitoring',
      'Security scanning',
    ],
    cta: 'Start Now',
  },
  {
    id: 'advanced',
    name: 'Advanced Plan',
    price: '$1,999',
    period: '/month · billed monthly',
    popular: false,
    features: [
      'Full cloud infrastructure',
      'Unlimited web projects',
      'iOS + Android apps',
      'Full digital marketing',
      'Dedicated account manager',
      'SLA 99.99% uptime',
      'Enterprise security suite',
    ],
    cta: 'Contact Sales',
  },
] as const;

export const CONTACT_INFO = [
  { icon: '📞', label: 'Phone', value: '+1 (844) 860 6446', sub: null },
  { icon: '✉', label: 'Email', value: 'info@webediah.com', sub: null },
  { icon: '📍', label: 'Location', value: 'Michigan, USA', sub: null },
  {
    icon: '🕐',
    label: 'Working Hours',
    value: 'Mon – Fri · 9:00am – 6:00pm',
    sub: '24/7 Support Available',
  },
] as const;

export const STATS = [
  { number: 500, suffix: '+', label: 'Projects Delivered' },
  { number: 98, suffix: '%', label: 'Client Satisfaction' },
  { number: 10, suffix: '+', label: 'Years Experience' },
  { number: 0, suffix: '24/7', label: 'Live Support' },
] as const;
