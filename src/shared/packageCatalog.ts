export interface OfficialPackageMeta {
  id: string;
  category: 'Website Development' | 'Application Development' | 'Custom Software Development';
  name: string;
  price: string;
  solutionType: 'Static Website' | 'Dynamic Website' | 'E-Commerce' | 'Web Application' | 'Custom Software';
  budgetRange: 'Under ₹25,000' | '₹25,000 – ₹75,000' | '₹75,000 – ₹2,00,000';
}

export const OFFICIAL_PACKAGE_LOOKUP: readonly OfficialPackageMeta[] = [
  {
    id: 'starter-website',
    category: 'Website Development',
    name: 'Starter Website',
    price: '₹4,999',
    solutionType: 'Static Website',
    budgetRange: 'Under ₹25,000'
  },
  {
    id: 'business-website',
    category: 'Website Development',
    name: 'Business Website',
    price: '₹9,999',
    solutionType: 'Dynamic Website',
    budgetRange: 'Under ₹25,000'
  },
  {
    id: 'premium-website',
    category: 'Website Development',
    name: 'Premium Website',
    price: '₹14,999',
    solutionType: 'Dynamic Website',
    budgetRange: 'Under ₹25,000'
  },
  {
    id: 'ecommerce-website',
    category: 'Website Development',
    name: 'E-Commerce Website',
    price: '₹19,999',
    solutionType: 'E-Commerce',
    budgetRange: 'Under ₹25,000'
  },
  {
    id: 'basic-application',
    category: 'Application Development',
    name: 'Basic Application',
    price: '₹14,999',
    solutionType: 'Web Application',
    budgetRange: 'Under ₹25,000'
  },
  {
    id: 'professional-application',
    category: 'Application Development',
    name: 'Professional Application',
    price: '₹29,999',
    solutionType: 'Web Application',
    budgetRange: '₹25,000 – ₹75,000'
  },
  {
    id: 'advanced-application',
    category: 'Application Development',
    name: 'Advanced Application',
    price: '₹49,999',
    solutionType: 'Web Application',
    budgetRange: '₹25,000 – ₹75,000'
  },
  {
    id: 'business-software',
    category: 'Custom Software Development',
    name: 'Business Software',
    price: '₹99,999',
    solutionType: 'Custom Software',
    budgetRange: '₹75,000 – ₹2,00,000'
  },
  {
    id: 'professional-enterprise-software',
    category: 'Custom Software Development',
    name: 'Professional Enterprise Software',
    price: '₹1,49,999',
    solutionType: 'Custom Software',
    budgetRange: '₹75,000 – ₹2,00,000'
  },
  {
    id: 'enterprise-custom-software',
    category: 'Custom Software Development',
    name: 'Enterprise Custom Software',
    price: '₹1,99,999',
    solutionType: 'Custom Software',
    budgetRange: '₹75,000 – ₹2,00,000'
  }
] as const;

export const OFFICIAL_ADDITIONAL_SERVICE_PRICES: Record<string, string> = {
  'Domain setup': '₹499 onwards',
  'Hosting setup': '₹999 onwards',
  'Monthly maintenance': '₹999–₹4,999',
  'SEO services': '₹2,999 onwards',
  'Website redesign': '₹3,999 onwards',
  'Additional website page': '₹499–₹999',
  'Additional application module': '₹3,000–₹10,000',
  'API integration': '₹2,000–₹8,000',
  'Payment gateway integration': '₹3,000–₹7,000',
  'AI integration': '₹5,000–₹20,000',
  'Advanced analytics dashboard': '₹5,000–₹15,000',
  'Custom automation': '₹5,000 onwards',
  'Priority support': '₹2,999/month onwards'
};

export const SPECIAL_ENQUIRY_PACKAGES: Record<string, { category: string; price: string }> = {
  'AI & Automation': { category: 'AI & Automation', price: 'Custom quote' }
};

export function findOfficialPackage(packageName: string): OfficialPackageMeta | undefined {
  return OFFICIAL_PACKAGE_LOOKUP.find((pkg) => pkg.name === packageName);
}

