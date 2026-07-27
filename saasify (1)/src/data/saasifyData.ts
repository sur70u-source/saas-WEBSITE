import { PricingTier, IntegrationApp, TeamMember, FaqItem, WorkflowStep } from '../types';

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Ideal for individuals and small startups automating core daily tasks.',
    monthlyPrice: 19,
    annualPrice: 15,
    taskLimit: '5,000 tasks/month',
    features: [
      'Up to 10 active workflows',
      '5,000 automated tasks / mo',
      '15-minute sync interval',
      'Standard webhooks & triggers',
      'Access to 100+ native apps',
      'Email support (24h response)'
    ],
    ctaText: 'Start 14-Day Free Trial'
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For fast-growing teams requiring high-volume throughput & AI logic.',
    monthlyPrice: 79,
    annualPrice: 63,
    popular: true,
    taskLimit: '50,000 tasks/month',
    features: [
      'Unlimited active workflows',
      '50,000 automated tasks / mo',
      'Real-time instant triggers (<1s)',
      'Gemini AI auto-transformation',
      'Custom JavaScript & Python scripts',
      '500+ premium integrations',
      'Priority 24/7 chat & ticket support',
      'Shared team workspaces & RBAC'
    ],
    ctaText: 'Start Free Pro Trial'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Dedicated infrastructure, custom SLAs, and enterprise security compliance.',
    monthlyPrice: 249,
    annualPrice: 199,
    taskLimit: 'Unlimited tasks',
    features: [
      'Unlimited tasks & workflows',
      'Dedicated single-tenant infrastructure',
      'SOC2 Type II & HIPAA compliance',
      'SSO / SAML 2.0 & SCIM provisioning',
      'Custom SLA guarantees (99.99%)',
      'Dedicated Customer Success Manager',
      'Custom integration development',
      'Audit log exports & SIEM pipeline'
    ],
    ctaText: 'Talk to Enterprise Sales'
  }
];

export const INTEGRATION_APPS: IntegrationApp[] = [
  { id: 'slack', name: 'Slack', category: 'Communication', description: 'Trigger messages, alerts, and bot responses instantly.', iconName: 'MessageSquare', popular: true },
  { id: 'hubspot', name: 'HubSpot', category: 'CRM', description: 'Sync contacts, deals, and sales pipelines automatically.', iconName: 'Users', popular: true },
  { id: 'notion', name: 'Notion', category: 'Productivity', description: 'Create database entries and update workspace docs.', iconName: 'FileText', popular: true },
  { id: 'postgres', name: 'PostgreSQL', category: 'Database', description: 'Run raw SQL or stream table change data directly.', iconName: 'Database', popular: true },
  { id: 'github', name: 'GitHub', category: 'DevOps', description: 'Listen to pull requests, issue labels, and commit pushes.', iconName: 'GitBranch', popular: true },
  { id: 'salesforce', name: 'Salesforce', category: 'CRM', description: 'Enterprise lead routing and pipeline automation.', iconName: 'Briefcase', popular: true },
  { id: 'gemini', name: 'Google Gemini', category: 'AI', description: 'Summarize text, extract entity data, and classify intent.', iconName: 'Sparkles', popular: true },
  { id: 'stripe', name: 'Stripe', category: 'Database', description: 'Process checkout webhooks, MRR alerts, and refunds.', iconName: 'CreditCard', popular: true },
  { id: 'jira', name: 'Jira', category: 'Productivity', description: 'Auto-generate tickets from customer support channels.', iconName: 'CheckSquare', popular: true },
  { id: 'aws', name: 'AWS Lambda', category: 'DevOps', description: 'Invoke serverless functions on custom event triggers.', iconName: 'Cpu', popular: false },
  { id: 'zendesk', name: 'Zendesk', category: 'Communication', description: 'Ticket creation, escalations, and SLA monitoring.', iconName: 'Headphones', popular: false },
  { id: 'airtable', name: 'Airtable', category: 'Productivity', description: 'No-code database record creation and automated views.', iconName: 'Grid', popular: false }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Elena Rostova',
    role: 'Co-Founder & CEO',
    bio: 'Former VP of Product at Stripe. 12+ years building enterprise developer platforms and automated workflow engines.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    linkedIn: '#',
    twitter: '#'
  },
  {
    name: 'Marcus Chen',
    role: 'Co-Founder & CTO',
    bio: 'Ex-Google Infrastructure Lead. Expert in distributed systems, real-time message queues, and low-latency compilers.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    linkedIn: '#',
    twitter: '#'
  },
  {
    name: 'Sarah Jenkins',
    role: 'VP of Product',
    bio: 'Previously led design and growth at Figma. Passionate about empowering non-technical users with intuitive drag-and-drop visuals.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    linkedIn: '#',
    twitter: '#'
  },
  {
    name: 'David Alaba',
    role: 'Head of AI Engineering',
    bio: 'PhD in Computer Science from Stanford. Specializes in LLM orchestration, structured output compilation, and AI agents.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    linkedIn: '#',
    twitter: '#'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'How does SaaSify differ from traditional automation tools?',
    answer: 'SaaSify combines visual drag-and-drop workflow building with built-in Gemini AI intelligence and real-time execution (<1s latency). Unlike legacy tools, SaaSify generates structured code under the hood, allowing both no-code users and engineers to build resilient, self-healing automations.'
  },
  {
    id: 'faq-2',
    category: 'General',
    question: 'Can I try SaaSify for free without entering a credit card?',
    answer: 'Yes! Our 14-day Pro trial gives you full access to all features, AI nodes, and integrations with zero upfront payment required. You can upgrade or downgrade at any time.'
  },
  {
    id: 'faq-3',
    category: 'Billing',
    question: 'How are automated tasks calculated?',
    answer: 'A task is counted every time a single workflow step or action successfully executes. Workflow triggers that check for changes without finding new data do not count against your monthly task allowance.'
  },
  {
    id: 'faq-4',
    category: 'Billing',
    question: 'What happens if my team exceeds our monthly task limit?',
    answer: 'We never pause your critical operational workflows automatically. If you approach your limit, we send proactive notifications. You can enable automatic scale pay-as-you-go top-ups or seamlessly upgrade to a higher plan.'
  },
  {
    id: 'faq-5',
    category: 'Technical',
    question: 'Does SaaSify support custom code or custom API connectors?',
    answer: 'Absolutely. You can run custom JavaScript/TypeScript and Python code blocks directly inside your workflow steps, process complex JSON payloads, and connect to any API using our Universal HTTP/Webhook module.'
  },
  {
    id: 'faq-6',
    category: 'Security',
    question: 'How does SaaSify protect our sensitive corporate data?',
    answer: 'We adhere to bank-grade security standards. All data in transit is encrypted via TLS 1.3, and data at rest is encrypted using AES-256 keys managed via AWS KMS. We are SOC 2 Type II certified and offer dedicated Enterprise VPC deployments.'
  }
];

export const DEFAULT_WORKFLOW_DEMO: WorkflowStep[] = [
  {
    id: 'step-1',
    type: 'trigger',
    title: 'New Customer Deal Closed',
    description: 'Triggers instantly when a deal reaches "Closed Won" status in HubSpot.',
    icon: 'Users',
    app: 'HubSpot',
    status: 'idle',
    config: { Pipeline: 'Enterprise Sales', Amount: '>$10,000' }
  },
  {
    id: 'step-2',
    type: 'ai_transform',
    title: 'AI Customer Sentiment & Intent Summary',
    description: 'Uses Gemini to extract core onboarding requirements & key stakeholders.',
    icon: 'Sparkles',
    app: 'Google Gemini',
    status: 'idle',
    config: { Model: 'Gemini 1.5 Flash', TargetFormat: 'JSON Summary' }
  },
  {
    id: 'step-3',
    type: 'action',
    title: 'Post Alert to #sales-wins Channel',
    description: 'Sends a formatted rich block card with deal stats and customer notes.',
    icon: 'MessageSquare',
    app: 'Slack',
    status: 'idle',
    config: { Channel: '#sales-wins', Mention: '@onboarding-team' }
  },
  {
    id: 'step-4',
    type: 'action',
    title: 'Generate Onboarding Project Board',
    description: 'Creates a pre-configured template board with task assignments.',
    icon: 'FileText',
    app: 'Notion',
    status: 'idle',
    config: { Workspace: 'Client Onboarding', Template: 'Enterprise Client V2' }
  }
];
