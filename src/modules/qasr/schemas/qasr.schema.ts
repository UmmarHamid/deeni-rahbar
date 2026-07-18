import { z } from 'zod';

export const qasrEligibilitySchema = z.object({
  startingLocation: z.string().min(1, 'Please enter a starting location.'),
  destination: z.string().min(1, 'Please enter a destination.'),
  oneWayDistanceKm: z.coerce.number().min(0, 'Enter a distance of 0 or more.'),
  intendedStayDays: z.coerce.number().int('Enter whole days.').min(0, 'Enter 0 or more days.'),
  madhhab: z.enum(['shafii', 'hanafi', 'maliki', 'hanbali'], {
    message: 'Please select a Madhhab.',
  }),
});

export type QasrEligibilityFormValues = z.input<typeof qasrEligibilitySchema>;
export type QasrEligibilityInput = z.output<typeof qasrEligibilitySchema>;
