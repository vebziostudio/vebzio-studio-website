import { z } from 'zod';

export const CITIES = [
  'Kolhapur',
  'Pune',
  'Mumbai',
  'Other Maharashtra',
  'PAN India / Global'
] as const;

export const SOLUTION_TYPES = [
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
  '₹5,00,000+ / Enterprise'
] as const;

export const ENQUIRY_STATUSES = [
  'NEW',
  'REVIEWING',
  'SCOPED',
  'PROPOSAL_SENT',
  'WON',
  'ARCHIVED'
] as const;

export const USER_ROLES = ['ADMIN', 'MANAGER', 'USER'] as const;

export type City = (typeof CITIES)[number];
export type SolutionType = (typeof SOLUTION_TYPES)[number];
export type BudgetRange = (typeof BUDGET_RANGES)[number];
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

export const enquiryInputSchema = z.object({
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
  city: z.enum(CITIES, { message: 'Please select a target city or region.' }),
  solutionType: z.enum(SOLUTION_TYPES, {
    message: 'Please choose a solution type.'
  }),
  budgetRange: z.enum(BUDGET_RANGES, {
    message: 'Please select an estimated budget range.'
  }),
  projectBrief: cleanString(3000).pipe(
    z.string().min(15, 'Please share at least 15 characters describing your goals or system requirements.')
  ),
  consentAccepted: z.literal(true, {
    message: 'Please accept the Privacy Policy consent to submit your enquiry.'
  }),
  websiteUrl: z.string().max(200).optional().default('')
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
