import { z } from 'zod';

export const qurbaniEligibilitySchema = z.object({
  cashAndSavings: z.coerce.number().min(0, 'Enter a value of 0 or more.'),
  goldAndSilver: z.coerce.number().min(0, 'Enter a value of 0 or more.'),
  investments: z.coerce.number().min(0, 'Enter a value of 0 or more.'),
  shortTermDebts: z.coerce.number().min(0, 'Enter a value of 0 or more.'),
  nisabValue: z.coerce.number().positive('Enter the nisab value for your methodology.'),
});

export type QurbaniEligibilityFormValues = z.input<typeof qurbaniEligibilitySchema>;
export type QurbaniEligibilityInput = z.output<typeof qurbaniEligibilitySchema>;
