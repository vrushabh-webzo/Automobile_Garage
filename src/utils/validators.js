// src/utils/validators.js
import { z } from 'zod';

export const indianPhoneRegex = /^(\+91[-\s]?)?[6-9]\d{9}$/;
export const indianRegRegex = /^[A-Z]{2}[-\s]?\d{1,2}[-\s]?[A-Z]{1,3}[-\s]?\d{4}$/i;

export const vehicleStepSchema = z.object({
  brand: z.string().min(1, 'Please select a car brand'),
  model: z.string().min(1, 'Please select a car model'),
  year: z
    .string()
    .regex(/^(199\d|20[0-2]\d)$/, 'Enter a valid manufacturing year (1990–2026)'),
  regNumber: z
    .string()
    .trim()
    .regex(indianRegRegex, 'Enter a valid registration number (e.g. GJ-01-AB-1234)'),
  fuel: z.string().min(1, 'Please select fuel type'),
});

export const scheduleStepSchema = z.object({
  date: z.string().min(1, 'Please choose a service date'),
  timeSlot: z.string().min(1, 'Please choose a time slot'),
  pickupDrop: z.boolean(),
  address: z.string().optional(),
}).superRefine((val, ctx) => {
  if (val.pickupDrop && (!val.address || val.address.trim().length < 8)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['address'],
      message: 'Please enter your full pickup address in Ahmedabad',
    });
  }
});

export const contactStepSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  phone: z.string().regex(indianPhoneRegex, 'Enter a valid 10-digit Indian mobile number'),
  email: z.string().email('Enter a valid email address'),
  notes: z.string().max(300, 'Keep notes under 300 characters').optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  phone: z.string().regex(indianPhoneRegex, 'Enter a valid 10-digit Indian mobile number'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Your name is required'),
  phone: z.string().regex(indianPhoneRegex, 'Enter a valid 10-digit mobile number'),
  carModel: z.string().min(2, 'Enter your car model'),
  message: z.string().min(10, 'Tell us a little more about the issue (min 10 chars)'),
});

export const rsaFormSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().regex(indianPhoneRegex, 'Enter a valid 10-digit mobile number'),
  location: z.string().min(5, 'Share your landmark or GPS coordinates'),
  issue: z.string().min(3, 'Select or describe the breakdown issue'),
});
