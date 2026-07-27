export type PageTab = 'home' | 'features' | 'pricing' | 'about' | 'contact' | 'faq';

export interface WorkflowStep {
  id: string;
  type: 'trigger' | 'action' | 'ai_transform' | 'condition';
  title: string;
  description: string;
  icon: string;
  app: string;
  status: 'idle' | 'running' | 'success' | 'error';
  config?: Record<string, string>;
}

export interface WorkflowRunLog {
  id: string;
  timestamp: string;
  workflowName: string;
  duration: string;
  status: 'Success' | 'Running' | 'Failed';
  itemsProcessed: number;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  features: string[];
  ctaText: string;
  taskLimit: string;
}

export interface IntegrationApp {
  id: string;
  name: string;
  category: 'CRM' | 'Communication' | 'Productivity' | 'Database' | 'DevOps' | 'AI';
  description: string;
  iconName: string;
  popular?: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedIn?: string;
  twitter?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Billing' | 'Technical' | 'Security';
}
