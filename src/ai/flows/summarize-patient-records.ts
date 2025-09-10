'use server';
/**
 * @fileOverview Summarizes a patient's health records for doctors.
 *
 * - summarizePatientRecords - A function that takes health records as input and returns a summary.
 * - SummarizePatientRecordsInput - The input type for the summarizePatientRecords function.
 * - SummarizePatientRecordsOutput - The return type for the summarizePatientRecords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePatientRecordsInputSchema = z.object({
  records: z.string().describe('The patient health records to summarize.'),
});
export type SummarizePatientRecordsInput = z.infer<typeof SummarizePatientRecordsInputSchema>;

const SummarizePatientRecordsOutputSchema = z.object({
  summary: z.string().describe('A summary of the patient health records.'),
});
export type SummarizePatientRecordsOutput = z.infer<typeof SummarizePatientRecordsOutputSchema>;

export async function summarizePatientRecords(input: SummarizePatientRecordsInput): Promise<SummarizePatientRecordsOutput> {
  return summarizePatientRecordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePatientRecordsPrompt',
  input: {schema: SummarizePatientRecordsInputSchema},
  output: {schema: SummarizePatientRecordsOutputSchema},
  prompt: `You are an expert medical summarizer. Please summarize the following patient health records for a doctor to quickly understand the patient\'s medical history.\n\nRecords: {{{records}}}`,
});

const summarizePatientRecordsFlow = ai.defineFlow(
  {
    name: 'summarizePatientRecordsFlow',
    inputSchema: SummarizePatientRecordsInputSchema,
    outputSchema: SummarizePatientRecordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
