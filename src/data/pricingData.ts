import type { BudgetRange, SolutionType } from '../shared/validation.js';

export type PackageCtaLabel =
  | 'Get Started'
  | 'Choose This Package'
  | 'Request a Quote'
  | 'Discuss Your Project';

export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  badge?: 'POPULAR';
  description: string;
  features: readonly string[];
  ctaLabel: PackageCtaLabel;
  solutionType: SolutionType;
  budgetRange: BudgetRange;
}

export interface PackageCategory {
  id: 'website-development' | 'application-development' | 'custom-software-development';
  shortLabel: string;
  heading: 'Website Development' | 'Application Development' | 'Custom Software Development';
  description: string;
  budgetLabel: string;
  importantNote?: string;
  packages: readonly ServicePackage[];
}

export interface AdditionalServiceItem {
  service: string;
  price: string;
  solutionType: SolutionType;
  budgetRange: BudgetRange;
}

export interface DeliveryStandardRow {
  area: string;
  websites: string;
  applications: string;
  software: string;
}

export interface PaymentMilestoneRow {
  category: string;
  advance: string;
  developmentMilestone: string;
  finalDelivery: string;
  advancePct: number;
  milestonePct: number;
  finalPct: number;
}

export const BUSINESS_POSITIONING = {
  brandName: 'Vebzio Studio',
  positioning: 'Websites. Applications. Business Software.',
  categories: [
    {
      id: 'web-dev',
      title: 'Web Development',
      price: '₹4,999+',
      display: 'Web Development — ₹4,999+',
      targetSectionId: 'cat-website-development',
      solutionType: 'Static Website' as SolutionType,
      budgetRange: 'Under ₹25,000' as BudgetRange
    },
    {
      id: 'app-dev',
      title: 'App Development',
      price: '₹14,999+',
      display: 'App Development — ₹14,999+',
      targetSectionId: 'cat-application-development',
      solutionType: 'Web Application' as SolutionType,
      budgetRange: 'Under ₹25,000' as BudgetRange
    },
    {
      id: 'custom-software',
      title: 'Custom Software',
      price: '₹99,999+',
      display: 'Custom Software — ₹99,999+',
      targetSectionId: 'cat-custom-software-development',
      solutionType: 'Custom Software' as SolutionType,
      budgetRange: '₹75,000 – ₹2,00,000' as BudgetRange
    },
    {
      id: 'ai-automation',
      title: 'AI & Automation',
      price: 'Custom quote',
      display: 'AI & Automation — Custom quote',
      targetSectionId: 'ai-automation-quote',
      solutionType: 'AI Automation & BI' as SolutionType,
      budgetRange: '₹25,000 – ₹75,000' as BudgetRange
    }
  ],
  note: 'Illustrative service positioning and pricing. Final quotations depend on requirements.'
} as const;

export const PRICING_CATEGORIES: readonly PackageCategory[] = [
  {
    id: 'website-development',
    shortLabel: 'Website Development',
    heading: 'Website Development',
    description:
      'Professional websites for individuals, startups, small businesses, and established brands.',
    budgetLabel: 'Maximum budget: ₹20,000',
    packages: [
      {
        id: 'starter-website',
        name: 'Starter Website',
        price: '₹4,999',
        description: 'For individuals and small businesses.',
        features: [
          'Up to 3 pages',
          'Responsive design',
          'Contact form',
          'WhatsApp integration',
          'Basic SEO',
          'Basic security configuration'
        ],
        ctaLabel: 'Get Started',
        solutionType: 'Static Website',
        budgetRange: 'Under ₹25,000'
      },
      {
        id: 'business-website',
        name: 'Business Website',
        price: '₹9,999',
        badge: 'POPULAR',
        description: 'For startups and growing businesses.',
        features: [
          'Up to 6 pages',
          'Premium UI/UX',
          'Responsive design',
          'Contact and enquiry forms',
          'WhatsApp integration',
          'SEO setup',
          'Analytics integration',
          'Performance optimization'
        ],
        ctaLabel: 'Choose This Package',
        solutionType: 'Dynamic Website',
        budgetRange: 'Under ₹25,000'
      },
      {
        id: 'premium-website',
        name: 'Premium Website',
        price: '₹14,999',
        description: 'For established businesses and brands.',
        features: [
          'Up to 10 pages',
          'Custom UI/UX',
          'Advanced animations',
          'Blog or portfolio',
          'Lead generation system',
          'SEO optimization',
          'Analytics dashboard integration',
          'Security configuration',
          'Deployment and testing'
        ],
        ctaLabel: 'Request a Quote',
        solutionType: 'Dynamic Website',
        budgetRange: 'Under ₹25,000'
      },
      {
        id: 'ecommerce-website',
        name: 'E-Commerce Website',
        price: '₹19,999',
        description: 'For online stores and product businesses.',
        features: [
          'Product catalogue',
          'Shopping cart',
          'Customer registration',
          'Order management',
          'Payment gateway integration',
          'Admin dashboard',
          'Responsive checkout',
          'Basic security and testing'
        ],
        ctaLabel: 'Discuss Your Project',
        solutionType: 'E-Commerce',
        budgetRange: 'Under ₹25,000'
      }
    ]
  },
  {
    id: 'application-development',
    shortLabel: 'Application Development',
    heading: 'Application Development',
    description:
      'Modern, scalable web applications and business applications designed to automate business operations.',
    budgetLabel: 'Maximum budget: ₹50,000',
    importantNote:
      'Important: These packages cover web applications and business applications. Native Android/iOS apps may require separate pricing.',
    packages: [
      {
        id: 'basic-application',
        name: 'Basic Application',
        price: '₹14,999',
        description: 'For small businesses and simple workflows.',
        features: [
          'Login and registration',
          'User dashboard',
          'CRUD operations',
          'Database integration',
          'Basic admin panel',
          'Form validation',
          'Responsive UI',
          'Basic security and testing'
        ],
        ctaLabel: 'Get Started',
        solutionType: 'Web Application',
        budgetRange: 'Under ₹25,000'
      },
      {
        id: 'professional-application',
        name: 'Professional Application',
        price: '₹29,999',
        badge: 'POPULAR',
        description: 'For startups and growing organizations.',
        features: [
          'Complete authentication',
          'Role-based access',
          'Admin and user dashboards',
          'REST API integration',
          'Database management',
          'Search, filters and pagination',
          'Reports and analytics',
          'Email notifications',
          'Security controls',
          'Automated testing',
          'Deployment'
        ],
        ctaLabel: 'Choose This Package',
        solutionType: 'Web Application',
        budgetRange: '₹25,000 – ₹75,000'
      },
      {
        id: 'advanced-application',
        name: 'Advanced Application',
        price: '₹49,999',
        description: 'For advanced business requirements.',
        features: [
          'Advanced authentication',
          'Multi-role access control',
          'Multiple dashboard modules',
          'Advanced API integrations',
          'Database optimization',
          'File uploads and management',
          'Analytics and reporting',
          'Third-party integrations',
          'Notifications',
          'Security testing',
          'Performance optimization',
          'CI/CD setup',
          'Production deployment'
        ],
        ctaLabel: 'Request a Quote',
        solutionType: 'Web Application',
        budgetRange: '₹25,000 – ₹75,000'
      }
    ]
  },
  {
    id: 'custom-software-development',
    shortLabel: 'Custom Software',
    heading: 'Custom Software Development',
    description:
      'Customized business management systems, enterprise solutions, ERP, CRM, and advanced software designed around your business requirements.',
    budgetLabel: 'Budget: ₹1,00,000–₹2,00,000',
    packages: [
      {
        id: 'business-software',
        name: 'Business Software',
        price: '₹99,999',
        description: 'For small and medium businesses.',
        features: [
          'Custom business dashboard',
          'Employee management',
          'Customer management',
          'Product and inventory management',
          'Billing and invoice generation',
          'Reports and analytics',
          'Admin and staff roles',
          'Database management',
          'API integration',
          'Security implementation',
          'Testing and deployment'
        ],
        ctaLabel: 'Get Started',
        solutionType: 'Custom Software',
        budgetRange: '₹75,000 – ₹2,00,000'
      },
      {
        id: 'professional-enterprise-software',
        name: 'Professional Enterprise Software',
        price: '₹1,49,999',
        badge: 'POPULAR',
        description: 'For growing companies and enterprises.',
        features: [
          'Custom ERP / CRM modules',
          'Multi-user management',
          'Advanced RBAC',
          'Workflow automation',
          'Inventory and sales management',
          'Financial reports',
          'Advanced analytics',
          'Third-party API integrations',
          'Audit logs',
          'Automated backups',
          'Security and performance testing',
          'CI/CD and deployment'
        ],
        ctaLabel: 'Choose This Package',
        solutionType: 'Custom Software',
        budgetRange: '₹75,000 – ₹2,00,000'
      },
      {
        id: 'enterprise-custom-software',
        name: 'Enterprise Custom Software',
        price: '₹1,99,999',
        description: 'For complex business operations.',
        features: [
          'Fully customized architecture',
          'Multiple business modules',
          'Multi-role and permission management',
          'Advanced workflow automation',
          'Advanced reporting and BI',
          'External API integrations',
          'Payment integration where required',
          'Audit trail and activity monitoring',
          'Advanced security controls',
          'Performance and load testing',
          'CI/CD pipeline',
          'Backup and disaster recovery planning',
          'Production deployment',
          'Technical documentation'
        ],
        ctaLabel: 'Discuss Your Project',
        solutionType: 'Custom Software',
        budgetRange: '₹75,000 – ₹2,00,000'
      }
    ]
  }
] as const;

export const ADDITIONAL_SERVICES = {
  heading: 'Additional Services',
  subtitle:
    'Extend your website, application, or software with additional development and support services.',
  items: [
    {
      service: 'Domain setup',
      price: '₹499 onwards',
      solutionType: 'Static Website',
      budgetRange: 'Under ₹25,000'
    },
    {
      service: 'Hosting setup',
      price: '₹999 onwards',
      solutionType: 'Static Website',
      budgetRange: 'Under ₹25,000'
    },
    {
      service: 'Monthly maintenance',
      price: '₹999–₹4,999',
      solutionType: 'IT Consulting',
      budgetRange: 'Under ₹25,000'
    },
    {
      service: 'SEO services',
      price: '₹2,999 onwards',
      solutionType: 'Technical SEO',
      budgetRange: 'Under ₹25,000'
    },
    {
      service: 'Website redesign',
      price: '₹3,999 onwards',
      solutionType: 'Dynamic Website',
      budgetRange: 'Under ₹25,000'
    },
    {
      service: 'Additional website page',
      price: '₹499–₹999',
      solutionType: 'Static Website',
      budgetRange: 'Under ₹25,000'
    },
    {
      service: 'Additional application module',
      price: '₹3,000–₹10,000',
      solutionType: 'Web Application',
      budgetRange: 'Under ₹25,000'
    },
    {
      service: 'API integration',
      price: '₹2,000–₹8,000',
      solutionType: 'Web Application',
      budgetRange: 'Under ₹25,000'
    },
    {
      service: 'Payment gateway integration',
      price: '₹3,000–₹7,000',
      solutionType: 'E-Commerce',
      budgetRange: 'Under ₹25,000'
    },
    {
      service: 'AI integration',
      price: '₹5,000–₹20,000',
      solutionType: 'AI Automation & BI',
      budgetRange: 'Under ₹25,000'
    },
    {
      service: 'Advanced analytics dashboard',
      price: '₹5,000–₹15,000',
      solutionType: 'AI Automation & BI',
      budgetRange: 'Under ₹25,000'
    },
    {
      service: 'Custom automation',
      price: '₹5,000 onwards',
      solutionType: 'AI Automation & BI',
      budgetRange: 'Under ₹25,000'
    },
    {
      service: 'Priority support',
      price: '₹2,999/month onwards',
      solutionType: 'IT Consulting',
      budgetRange: 'Under ₹25,000'
    }
  ] as readonly AdditionalServiceItem[],
  note: 'Third-party subscriptions, domain renewals, hosting, API usage, payment gateway fees, taxes and external licenses should be quoted separately.'
} as const;

export const DELIVERY_STANDARDS = {
  heading: 'Our Development & Delivery Standards',
  description:
    'Your original 50-point engineering checklist should be the quality standard across all three categories. However, the actual implementation should be proportional to the project scope.',
  rows: [
    {
      area: 'Responsive design',
      websites: 'Included',
      applications: 'Included',
      software: 'Included'
    },
    {
      area: 'Authentication',
      websites: 'Where required',
      applications: 'Included where applicable',
      software: 'Included'
    },
    {
      area: 'RBAC',
      websites: 'Basic if needed',
      applications: 'Advanced',
      software: 'Advanced'
    },
    {
      area: 'API security',
      websites: 'Where applicable',
      applications: 'Included',
      software: 'Included'
    },
    {
      area: 'Database',
      websites: 'Basic if needed',
      applications: 'Included',
      software: 'Included'
    },
    {
      area: 'Automated testing',
      websites: 'Basic',
      applications: 'Unit + integration',
      software: 'Comprehensive'
    },
    {
      area: 'Performance',
      websites: 'Included',
      applications: 'Included',
      software: 'Advanced'
    },
    {
      area: 'CI/CD',
      websites: 'Basic deployment',
      applications: 'As scoped',
      software: 'Included'
    },
    {
      area: 'Monitoring',
      websites: 'Basic',
      applications: 'As scoped',
      software: 'Advanced'
    },
    {
      area: 'Backups',
      websites: 'Hosting-dependent',
      applications: 'Configured where applicable',
      software: 'Planned and verified'
    },
    {
      area: 'Disaster recovery',
      websites: 'Not usually applicable',
      applications: 'Basic recovery plan',
      software: 'Recovery plan and testing'
    }
  ] as readonly DeliveryStandardRow[]
} as const;

export const PAYMENT_STRUCTURE = {
  heading: 'Transparent Payment Structure',
  subtitle: 'Milestone-based payments for a transparent and professional development process.',
  rows: [
    {
      category: 'Websites',
      advance: '50%',
      developmentMilestone: '30%',
      finalDelivery: '20%',
      advancePct: 50,
      milestonePct: 30,
      finalPct: 20
    },
    {
      category: 'Applications',
      advance: '40%',
      developmentMilestone: '30%',
      finalDelivery: '30%',
      advancePct: 40,
      milestonePct: 30,
      finalPct: 30
    },
    {
      category: 'Software',
      advance: '30%',
      developmentMilestone: '40%',
      finalDelivery: '30%',
      advancePct: 30,
      milestonePct: 40,
      finalPct: 30
    }
  ] as readonly PaymentMilestoneRow[],
  terms: [
    'Written project scope and deliverables.',
    'Estimated delivery timeline.',
    'Two revision rounds for design within agreed scope.',
    'Additional charges for new features.',
    'Client approval before production deployment.',
    'Source-code handover after final payment.',
    'Clearly defined bug-fix warranty and maintenance terms.'
  ] as readonly string[]
} as const;
