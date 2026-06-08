import { z } from 'zod';

const validateEmail = (email: string) => {
  if (!email) return false;
  const parts = email.split('@');
  if (parts.length !== 2) return false;
  const [localPart, domain] = parts;
  if (localPart.length === 0) return false;
  if (!domain.includes('.')) return false;
  return true;
};

const genderEnum = z.enum(['male', 'female', 'other'] as const);

export const formSchema = z.object({
  name: z.string()
    .min(1, 'Name is required')
    .regex(/^[A-Z]/, 'First letter must be uppercase'),
  
  age: z.number()
    .min(1, 'Age must be positive')
    .max(120, 'Age must be less than 120'),
  
  email: z.string()
    .refine(validateEmail, 'Invalid email format (example@domain.com)'),
  
  gender: genderEnum,
  
  terms: z.boolean()
    .refine(val => val === true, 'You must accept the Terms and Conditions'),
  
  password: z.string()
    .min(8, 'Password must be at least 8 characters'),
  
  confirmPassword: z.string(),
  
  country: z.string()
    .min(1, 'Please select a country'),
  
  image: z.string()
    .min(1, 'Please upload an image'),
  
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export type FormData = z.infer<typeof formSchema>;