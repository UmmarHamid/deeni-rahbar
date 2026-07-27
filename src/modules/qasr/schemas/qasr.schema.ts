import { z } from 'zod';

export const qasrEligibilitySchema = z.object({
  startingLocation: z.string().optional(),
  destination: z.string().optional(),
  oneWayDistanceKm: z.coerce.number().min(1, 'Please enter an estimated distance greater than 0.'),
  intendedStayDays: z.coerce.number().int('Enter whole days.').min(0, 'Enter 0 or more days.'),
  madhhab: z.enum(['shafii', 'hanafi', 'maliki', 'hanbali', 'salafi'], {
    message: 'Please select a Madhhab.',
  }),
});

export type QasrEligibilityFormValues = z.input<typeof qasrEligibilitySchema>;
export type QasrEligibilityInput = z.output<typeof qasrEligibilitySchema>;
