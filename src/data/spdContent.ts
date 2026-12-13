export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  deliverables: string[];
  aiAngle: string;
  span?: 'wide' | 'standard';
}

export interface WorkflowStage {
  step: string;
  title: string;
  summary: string;
  outcome: string;
  duration: string;
}

export interface BusinessScenario {
  id: string;
  city: string;
  sector: string;
  headline: string;
  flow: string;
  challenge: string;
  solution: string;
  modules: string[];
  illustrativeImpact: string;
}

export interface AiCapability {
  id: string;
  title: string;
  summary: string;
  inputLabel: string;
  outputLabel: string;
  sampleRows: { label: string; value: string }[];
}

export interface PricingCategory {
  id: string;
  category: string;
  range: string;
  cadence: string;
  summary: string;
  includes: string[];
}

export interface Founder {
  name: string;
  role: string;
  focus: string;
  image: string;
}

export const BRAND = {
  name: 'SPD HORIZON',
  tagline: 'Your Business. Our Intelligence. A Smarter Horizon.',
  visionHeadline: 'Making AI Accessible. Making Businesses Smarter.',
  visionStatement:
    'Every business deserves access to smarter technology, regardless of size or technical background.',
  subtitle: 'AI-Powered Business Solutions',
  location: 'Coimbatore, Tamil Nadu, India',
  logoImage: '/assets/aistudio/IMG-20261208-WA0022_fdaea8c5.jpg',
  portfolioUrl: 'https://spd-horizon.netlify.app/',
  instagramHandle: '@spd_horizon_',
  instagramUrl: 'https://www.instagram.com/spd_horizon_/',
  phoneDisplay: '+91 9384918827',
  phoneHref: 'tel:+919384918827',
  email: 'info.spdhorizon@gmail.com',
  emailHref: 'mailto:info.spdhorizon@gmail.com',
};

export const WHY_EXISTS = [
  {
    number: '01',
    title: 'Untapped Potential',
    description:
      'Businesses lack awareness of technology solutions that could transform their operations.',
  },
  {
    number: '02',
    title: 'Hidden Costs',
    description:
      'Manual processes waste time, money, and critical growth opportunities every single day.',
  },
  {
    number: '03',
    title: 'The Bridge',
    description:
      'We make AI accessible, affordable, and practical — for every business, every size.',
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'business-consulting',
    number: '01',
    title: 'Business Consulting',
    shortDesc: 'Strategic analysis and growth planning.',
    deliverables: [
      'Operational bottleneck & profitability analysis',
      'Unit-economics & margin clarity models',
      'Phased growth & technology adoption roadmap',
    ],
    aiAngle: 'Strategic decision modeling & growth diagnostics',
    span: 'wide',
  },
  {
    id: 'marketing-branding',
    number: '02',
    title: 'Marketing & Branding',
    shortDesc: 'Brand identity and campaign strategy.',
    deliverables: [
      'Distinctive brand identity & positioning',
      'Targeted campaign architecture & messaging',
      'Channel performance & audience insights',
    ],
    aiAngle: 'Campaign intelligence & audience targeting',
  },
  {
    id: 'sales-development',
    number: '03',
    title: 'Sales Development',
    shortDesc: 'CRM and lead management systems.',
    deliverables: [
      'Structured CRM & enquiry pipeline setup',
      'AI-powered lead categorization & follow-up flows',
      'Conversion tracking across enquiry channels',
    ],
    aiAngle: 'CRM automation & AI lead categorization',
  },
  {
    id: 'operations-management',
    number: '04',
    title: 'Operations Management',
    shortDesc: 'Workflow optimization and automation.',
    deliverables: [
      'End-to-end workflow & process optimization',
      'Demand forecasting & production planning',
      'Repetitive task elimination & SOP automation',
    ],
    aiAngle: 'Workflow automation & demand forecasting',
    span: 'wide',
  },
  {
    id: 'market-research',
    number: '05',
    title: 'Market Research',
    shortDesc: 'Competitive analysis and market entry.',
    deliverables: [
      'Competitor pricing & positioning benchmarks',
      'Regional demand & sector opportunity studies',
      'Structured market-entry feasibility briefs',
    ],
    aiAngle: 'Competitive pattern synthesis & trend mapping',
  },
  {
    id: 'hr-recruitment',
    number: '06',
    title: 'HR & Recruitment',
    shortDesc: 'Talent acquisition and onboarding.',
    deliverables: [
      'Structured talent acquisition pipelines',
      'Role scorecards & candidate screening flows',
      'Repeatable employee onboarding checklists',
    ],
    aiAngle: 'Screening assistance & onboarding automation',
  },
  {
    id: 'business-administration',
    number: '07',
    title: 'Business Administration',
    shortDesc: 'Financial dashboards and reporting.',
    deliverables: [
      'Real-time financial & profitability dashboards',
      'Automated MIS & executive reporting templates',
      'Centralized back-office document tracking',
    ],
    aiAngle: 'Automated reporting & real-time visibility',
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: '01',
    title: 'Understand',
    summary: 'Deep dive into business operations.',
    outcome: 'Complete picture of current workflows, team realities, and commercial goals.',
    duration: 'Discovery',
  },
  {
    step: '02',
    title: 'Identify',
    summary: 'Pinpoint inefficiencies and opportunities.',
    outcome: 'Prioritized map of manual bottlenecks, hidden costs, and high-ROI fixes.',
    duration: 'Diagnosis',
  },
  {
    step: '03',
    title: 'Design',
    summary: 'Create AI-powered solutions.',
    outcome: 'Tailored automation workflows, spreadsheets, or dashboards scoped to your budget.',
    duration: 'Architecture',
  },
  {
    step: '04',
    title: 'Implement',
    summary: 'Deploy systems and automation.',
    outcome: 'Live pilot deployment with clean team handover and zero operational disruption.',
    duration: 'Rollout',
  },
  {
    step: '05',
    title: 'Monitor',
    summary: 'Continuous optimization and support.',
    outcome: 'Ongoing refinements, reporting checks, and long-term post-launch partnership.',
    duration: 'Continuous Care',
  },
];

export const BUSINESS_SCENARIOS: BusinessScenario[] = [
  {
    id: 'automotive',
    city: 'Coimbatore',
    sector: 'Auto Manufacturer',
    headline: 'Performance Dashboards & Clear Growth Strategy',
    flow: 'Stagnant revenue → Performance dashboards + profitability analysis → Clear growth strategy',
    challenge:
      'Stagnant revenue and limited line-by-line visibility across production costs, dealer orders, and margin drivers make strategic expansion decisions risky.',
    solution:
      'SPD Horizon implements unified performance dashboards paired with granular profitability analysis so leadership sees exact margin levers and growth opportunities.',
    modules: [
      'Executive performance & revenue dashboards',
      'Product-line & order profitability analysis',
      'Actionable growth planning roadmap',
    ],
    illustrativeImpact: 'Illustrative scenario outcome: Clear growth strategy.',
  },
  {
    id: 'real-estate',
    city: 'Chennai',
    sector: 'Real Estate',
    headline: 'CRM & AI Lead Categorization for High-Volume Enquiries',
    flow: '500 monthly enquiries, manual tracking → CRM + AI lead categorization → 40% more conversions',
    challenge:
      'Handling 500+ monthly property enquiries manually across spreadsheets and messages causes slow follow-ups and lost high-intent buyers.',
    solution:
      'We deploy a structured CRM with AI lead categorization that scores buyer intent, routes priorities automatically, and keeps every advisor on schedule.',
    modules: [
      'Centralized CRM for 500+ monthly enquiries',
      'AI-driven lead categorization & priority scoring',
      'Automated follow-up & site-visit pipeline tracking',
    ],
    illustrativeImpact: 'Illustrative benchmark indicator: 40% more conversions (not guaranteed).',
  },
  {
    id: 'textile',
    city: 'Tiruppur',
    sector: 'Textile Exporter',
    headline: 'Demand Forecasting & Production Planning',
    flow: 'Inventory chaos → Demand forecasting + production planning → 25% waste reduction',
    challenge:
      'Unpredictable buyer schedules and inventory chaos lead to excess yarn/fabric stock, production bottlenecks, and avoidable material waste.',
    solution:
      'We connect demand forecasting directly to production planning schedules so procurement, knitting, and export dispatch remain tightly balanced.',
    modules: [
      'Raw-material & order demand forecasting',
      'Stage-wise production planning visibility',
      'Inventory variance & waste-control tracking',
    ],
    illustrativeImpact: 'Illustrative benchmark indicator: 25% waste reduction (not guaranteed).',
  },
];

export const INDUSTRIES = [
  {
    name: 'Automotive & Manufacturing',
    focus: 'Performance dashboards, profitability analysis, production planning',
  },
  {
    name: 'Healthcare & Pharma',
    focus: 'Appointment workflows, inventory control, automated reporting',
  },
  {
    name: 'Retail & E-commerce',
    focus: 'Demand forecasting, customer retention, sales analytics',
  },
  {
    name: 'Hospitality & Food Service',
    focus: 'Booking management, cost control, operations automation',
  },
  {
    name: 'Real Estate & Construction',
    focus: 'CRM lead categorization, enquiry tracking, project reporting',
  },
  {
    name: 'IT & Technology',
    focus: 'Pipeline management, resource planning, client reporting',
  },
  {
    name: 'Education & Training',
    focus: 'Admissions CRM, student onboarding, administration dashboards',
  },
  {
    name: 'Textile & Export',
    focus: 'Inventory forecasting, production planning, waste reduction',
  },
];

export const AI_CAPABILITIES: AiCapability[] = [
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    summary: 'Identify patterns and hidden business insights buried in your data.',
    inputLabel: 'Spreadsheets, Billing & Sales Records',
    outputLabel: 'Clear Pattern & Margin Insights',
    sampleRows: [
      { label: 'Profitability Drivers', value: 'Segment-Level Breakdown' },
      { label: 'Operational Bottlenecks', value: 'Root-Cause Flagged' },
      { label: 'Weekly Insight Digest', value: 'Automated Summary' },
    ],
  },
  {
    id: 'forecasting',
    title: 'Forecasting',
    summary: 'Predict trends, demand, and customer behavior before they happen.',
    inputLabel: 'Historical Order & Inventory Trends',
    outputLabel: 'Proactive Demand & Stock Planning',
    sampleRows: [
      { label: 'Demand Window', value: 'Ahead-of-Cycle Outlook' },
      { label: 'Inventory Buffer', value: 'Waste-Minimized Levels' },
      { label: 'Customer Behavior', value: 'Seasonal Trend Signals' },
    ],
  },
  {
    id: 'automation',
    title: 'Automation',
    summary: 'Eliminate repetitive manual tasks — free your team for what matters.',
    inputLabel: 'Manual Repetitive Daily Tasks',
    outputLabel: 'Dependable Automated Workflows',
    sampleRows: [
      { label: 'Lead Capture & Routing', value: 'Instant Automated Sync' },
      { label: 'Routine Reporting', value: 'Zero Manual Copy-Paste' },
      { label: 'Follow-Up Sequences', value: 'Scheduled Triggers' },
    ],
  },
  {
    id: 'decision-support',
    title: 'Decision Support',
    summary: 'AI-powered recommendations for smarter, faster choices.',
    inputLabel: 'Business Goals & Constraints',
    outputLabel: 'Prioritized Action Recommendations',
    sampleRows: [
      { label: 'Lead Prioritization', value: 'High-Intent First' },
      { label: 'Resource Allocation', value: 'ROI-Guided Options' },
      { label: 'Growth Strategy', value: 'Data-Backed Scenarios' },
    ],
  },
  {
    id: 'real-time-dashboards',
    title: 'Real-Time Dashboards',
    summary: 'Automated reporting and complete business visibility, always on.',
    inputLabel: 'Connected Operations, CRM & Finance',
    outputLabel: 'Always-On Executive Visibility',
    sampleRows: [
      { label: 'Financial Overview', value: 'Live Revenue & Margins' },
      { label: 'Sales Pipeline', value: 'Enquiry-to-Close View' },
      { label: 'Production Status', value: 'Real-Time Health Check' },
    ],
  },
];

export const IMPACT_METRICS = [
  {
    target: 60,
    suffix: '%+',
    label: 'Less Manual Work',
    detail: 'Reduction in repetitive, time-consuming tasks.',
  },
  {
    target: 40,
    suffix: '%',
    label: 'More Conversions',
    detail: 'Uplift potential through AI-powered CRM and lead systems.',
  },
  {
    target: 25,
    suffix: '%',
    label: 'Waste Reduced',
    detail: 'Inventory and production efficiency gains.',
  },
];

export const PRICING_CATEGORIES: PricingCategory[] = [
  {
    id: 'spreadsheets',
    category: 'Ready-to-Use Spreadsheets',
    range: '₹100 – ₹500',
    cadence: 'Instant Practical Templates',
    summary:
      'Pre-built, structured business spreadsheets designed to organize tracking, reporting, and daily clarity right away.',
    includes: [
      'Clean, ready-to-use calculation structure',
      'Organized sales, inventory, or expense tracking',
      'Zero technical setup required',
    ],
  },
  {
    id: 'custom-solutions',
    category: 'Custom Solutions',
    range: '₹999 – ₹4,999',
    cadence: 'Tailored Build',
    summary:
      'Bespoke tools, custom trackers, and targeted workflow automations built specifically for your business process.',
    includes: [
      'Customized to your exact business workflow',
      'Automation or smart logic integration',
      'Walkthrough and handover support',
    ],
  },
  {
    id: 'starter-reviews',
    category: 'Business Starter Reviews',
    range: '₹1,999 – ₹4,999',
    cadence: 'Diagnostic Engagement',
    summary:
      'Focused business audit identifying bottlenecks, hidden manual costs, and clear practical technology upgrades.',
    includes: [
      'Operations & workflow inefficiency review',
      'Prioritized AI & digital improvement plan',
      'Actionable next-step recommendations',
    ],
  },
  {
    id: 'pilot-projects',
    category: 'Pilot Projects',
    range: '₹5,000 – ₹15,000',
    cadence: 'Prove Value First',
    summary:
      'Full pilot implementation of an AI-powered CRM, dashboard, or workflow automation so you prove value before scaling.',
    includes: [
      'Live deployment on a high-impact workflow',
      'Team onboarding & hands-on setup',
      'Measurable pilot validation before full scale',
    ],
  },
  {
    id: 'monthly-support',
    category: 'Monthly Support',
    range: '₹2,500 – ₹10,000',
    cadence: 'Per Month · Ongoing',
    summary:
      'Continuous monitoring, updates, reporting refinements, and dedicated technical & strategic care after go-live.',
    includes: [
      'Continuous system optimization & updates',
      'Ongoing troubleshooting & workflow tweaks',
      'Long-term post-launch advisory support',
    ],
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Affordable Solutions',
    description:
      'Scale without expensive in-house technical teams. Practical solutions tailored to your business.',
  },
  {
    number: '02',
    title: 'Free 15-Min Consultation',
    description: 'Understand your needs before any commitment.',
  },
  {
    number: '03',
    title: 'Transparent Quotes',
    description: 'No hidden fees. Clear, upfront pricing always.',
  },
  {
    number: '04',
    title: 'Pilot Implementations',
    description: 'Prove value before scaling your investment.',
  },
  {
    number: '05',
    title: 'Continuous Support',
    description: 'We stay with you long after go-live.',
  },
];

export const FOUNDERS: Founder[] = [
  {
    name: 'Surjith',
    role: 'Co-Founder · Business Consulting & Growth',
    focus:
      'Leads strategic advisory, client growth planning, and commercial alignment so every technical solution drives measurable business value.',
    image: '/assets/aistudio/Screenshot_2026_1213_091551_2a963f39.png',
  },
  {
    name: 'Prajeeth',
    role: 'Co-Founder · Operations & Systems Strategy',
    focus:
      'Translates complex operational bottlenecks into streamlined workflows, forecasting models, and scalable client systems.',
    image: '/assets/aistudio/Screenshot_2026_1213_091608_e498068f.png',
  },
  {
    name: 'Darunima',
    role: 'Co-Founder · Head of Tech Execution & Engineering',
    focus:
      'Leads all technical projects end-to-end—architecting, building, closing every technical implementation, and driving continuous code and system refinements.',
    image: '/assets/aistudio/Screenshot_2026_1213_091622_19a4e61e.png',
  },
];
