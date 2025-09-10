'use server';

import { summarizePatientRecords } from '@/ai/flows/summarize-patient-records';
import { z } from 'zod';

const SummarizeSchema = z.object({
  records: z.string(),
});

export async function getSummary(formData: FormData) {
  try {
    const validatedData = SummarizeSchema.safeParse({
      records: formData.get('records'),
    });

    if (!validatedData.success) {
      return {
        success: false,
        error: 'Invalid input.',
      };
    }
    
    const result = await summarizePatientRecords({ records: validatedData.data.records });
    return {
      success: true,
      summary: result.summary,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: 'Failed to generate summary.',
    };
  }
}
