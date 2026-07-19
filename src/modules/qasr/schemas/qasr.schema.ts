import { z } from 'zod';

export const qasrEligibilitySchema = z.object({
  startLocation: z.string().optional(),
  destination: z.string().optional(),
  madhhab: z.enum(['hanafi', 'shafii', 'maliki', 'hanbali'] as const, {
    message: 'Please select a Madhhab',
  }),
  oneWayDistanceKm: z.coerce.number().min(0, 'Enter a distance of 0 or more.'),
  intendedStayDays: z.coerce.number().int('Enter whole days.').min(0, 'Enter 0 or more days.'),
  hasLeftCityBoundary: z.boolean(),
  isDestinationHomeTown: z.boolean(),
});

export type QasrEligibilityFormValues = z.input<typeof qasrEligibilitySchema>;
export type QasrEligibilityInput = z.output<typeof qasrEligibilitySchema>;
