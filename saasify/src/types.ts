export type NavTab = 'home' | 'features' | 'pricing' | 'about' | 'contact' | 'faq';

export interface IntegrationTool {
  id: string;
  name: string;
  category: 'Communication' | 'Development' | 'Cloud' | 'Analytics' | 'Productivity';
  iconName: string;
  description: string;
  popular?: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

export interface FaqItem {
  id: string;
  category: 'General' | 'Security' | 'Billing' | 'Integrations';
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface DemoBookingData {
  fullName: string;
  email: string;
  companyName: string;
  teamSize: string;
  interest: string;
  preferredDate: string;
  preferredTime: string;
}
