import { z } from 'zod';
import {
  OFFICIAL_ADDITIONAL_SERVICE_PRICES,
  SPECIAL_ENQUIRY_PACKAGES,
  findOfficialPackage
} from './packageCatalog.js';

export const CITIES = [
  'Kolhapur',
  'Pune',
  'Mumbai',
  'Other Maharashtra',
  'PAN India / Global'
] as const;

export const SOLUTION_TYPES = [
  'Website Development',
  'Static Website',
  'Dynamic Website',
  'Web Application',
  'Custom Software',
  'Mobile App',
  'IT Consulting',
  'E-Commerce',
  'AI Automation & BI',
  'Technical SEO'
] as const;

export const BUDGET_RANGES = [
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹2,00,000',
  '₹2,00,000 – ₹5,00,000',
  '₹5,00,000+ / Enterprise',
  'To be discussed'
] as const;

export const INDUSTRIES = [
  'Real Estate',
  'Healthcare & Clinics',
  'Restaurants & Hospitality',
  'Manufacturing',
  'Educational Institutes',
  'Gyms & Fitness',
  'Marketing Agencies',
  'Professional Services',
  'Retail & E-Commerce',
  'Other / General Business'
] as const;

export const EXPECTED_TIMELINES = [
  'Immediate (< 2 weeks)',
  '1–2 months',
  '2–3 months',
  '3+ months / Flexible',
  'Not decided yet'
] as const;

export const ENQUIRY_STATUSES = [
  'NEW',
  'CONTACTED',
  'QUALIFIED',
  'REVIEWING',
  'SCOPED',
  'PROPOSAL_SENT',
  'NEGOTIATION',
  'WON',
  'LOST',
  'ARCHIVED'
] as const;

export const USER_ROLES = ['ADMIN', 'MANAGER', 'USER'] as const;

export type City = (typeof CITIES)[number];
export type SolutionType = (typeof SOLUTION_TYPES)[number];
export type BudgetRange = (typeof BUDGET_RANGES)[number];
export type IndustryType = (typeof INDUSTRIES)[number];
export type ExpectedTimeline = (typeof EXPECTED_TIMELINES)[number];
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];
export type UserRole = (typeof USER_ROLES)[number];

export interface SafeUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  createdAt: string;
}

const cleanString = (max: number) =>
  z
    .string()
    .transform((v) => v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim())
    .pipe(z.string().max(max));

export const enquiryInputSchema = z
  .object({
    fullName: cleanString(120).pipe(
      z.string().min(2, 'Please enter your full name (at least 2 characters).')
    ),
    email: cleanString(254).pipe(
      z.string().email('Please provide a valid work or personal email address.')
    ),
    phone: cleanString(24).pipe(
      z
        .string()
        .regex(/^\+?[0-9\s\-()]{8,20}$/, 'Enter a valid phone or WhatsApp number (8–20 digits).')
    ),
    companyName: cleanString(160).optional().default(''),
    industry: cleanString(100).optional().default(''),
    city: z.enum(CITIES, { message: 'Please select a target city or region.' }).optional().default('PAN India / Global'),
    solutionType: z.enum(SOLUTION_TYPES, {
      message: 'Please choose a solution type.'
    }),
    budgetRange: z
      .enum(BUDGET_RANGES, {
        message: 'Please select an estimated budget range.'
      })
      .optional()
      .default('To be discussed'),
    expectedTimeline: cleanString(80).optional().default(''),
    packageCategory: cleanString(120).optional().default(''),
    packageName: cleanString(120).optional().default(''),
    packagePrice: cleanString(60).optional().default(''),
    projectBrief: cleanString(3000).pipe(
      z.string().min(15, 'Please share at least 15 characters describing your goals or system requirements.')
    ),
    consentAccepted: z.literal(true, {
      message: 'Please accept the Privacy Policy consent to submit your enquiry.'
    }),
    websiteUrl: z.string().max(200).optional().default('')
  })
  .superRefine((data, ctx) => {
    const pkgName = data.packageName.trim();
    const pkgCat = data.packageCategory.trim();
    const pkgPrice = data.packagePrice.trim();

    if (!pkgName && !pkgCat && !pkgPrice) {
      return;
    }

    const officialPkg = findOfficialPackage(pkgName);
    if (officialPkg) {
      if (pkgCat !== officialPkg.category) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['packageCategory'],
          message: 'Selected category does not match the official package catalog.'
        });
      }
      if (pkgPrice !== officialPkg.price) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['packagePrice'],
          message: 'Selected package price does not match the official package price.'
        });
      }
      return;
    }

    const additionalPrice = OFFICIAL_ADDITIONAL_SERVICE_PRICES[pkgName];
    if (additionalPrice) {
      if (pkgCat !== 'Additional Services') {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['packageCategory'],
          message: 'Selected category must be Additional Services for this add-on.'
        });
      }
      if (pkgPrice !== additionalPrice) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['packagePrice'],
          message: 'Selected add-on price does not match the approved price list.'
        });
      }
      return;
    }

    const specialPkg = SPECIAL_ENQUIRY_PACKAGES[pkgName];
    if (specialPkg) {
      if (pkgCat !== specialPkg.category || pkgPrice !== specialPkg.price) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['packagePrice'],
          message: 'Selected service package details do not match approved pricing.'
        });
      }
      return;
    }

    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['packageName'],
      message: 'Please select a valid Vebzio Studio service package.'
    });
  });

export type EnquiryInput = z.infer<typeof enquiryInputSchema>;

export const passwordPolicySchema = z
  .string()
  .min(10, 'Password must be at least 10 characters long.')
  .max(128, 'Password cannot exceed 128 characters.')
  .regex(/[a-z]/, 'Password must include at least one lowercase letter.')
  .regex(/[A-Z]/, 'Password must include at least one uppercase letter.')
  .regex(/[0-9]/, 'Password must include at least one digit.')
  .regex(/[^A-Za-z0-9]/, 'Password must include at least one special character.');

export const registerSchema = z.object({
  fullName: cleanString(120).pipe(z.string().min(2, 'Full name must be at least 2 characters.')),
  email: cleanString(254)
    .pipe(z.string().email('Enter a valid email address.'))
    .transform((e) => e.toLowerCase()),
  password: passwordPolicySchema
});

export const loginSchema = z.object({
  email: cleanString(254)
    .pipe(z.string().email('Enter a valid email address.'))
    .transform((e) => e.toLowerCase()),
  password: z.string().min(1, 'Password is required.').max(128)
});

export const forgotPasswordSchema = z.object({
  email: cleanString(254)
    .pipe(z.string().email('Enter a valid email address.'))
    .transform((e) => e.toLowerCase())
});

export const resetPasswordSchema = z.object({
  token: z.string().min(32, 'Invalid reset token.').max(256),
  newPassword: passwordPolicySchema
});

export const updateEnquirySchema = z
  .object({
    status: z.enum(ENQUIRY_STATUSES).optional(),
    note: cleanString(2000).pipe(z.string().min(1)).optional()
  })
  .refine((data) => data.status !== undefined || data.note !== undefined, {
    message: 'Provide status or note to update.'
  });

export const createInvoiceSchema = z.object({
  enquiryId: z.string().uuid().optional().nullable(),
  userId: z.string().uuid().optional().nullable(),
  orderRef: cleanString(80).pipe(z.string().min(4)),
  amountPaise: z.number().int().positive().max(500_000_000),
  currency: z.enum(['INR', 'USD']).default('INR')
});

export const verifyPaymentSchema = z.object({
  orderRef: cleanString(80).pipe(z.string().min(4)),
  paymentId: cleanString(120).pipe(z.string().min(4)),
  signature: cleanString(256).pipe(z.string().min(16))
});

export const deleteAccountSchema = z.object({
  password: z.string().min(1, 'Current password is required to delete your account.').max(128)
});

export const updateRoleSchema = z.object({
  role: z.enum(USER_ROLES)
});
