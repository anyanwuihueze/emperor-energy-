'use server';
/**
 * @fileOverview This file defines a Genkit flow for AI-powered issue diagnosis of AC or electrical problems.
 *
 * - diagnoseIssue - A function that takes a user's description of an issue and provides a preliminary diagnosis and suggests relevant services.
 * - IssueDiagnosisInput - The input type for the diagnoseIssue function, including a description of the issue.
 * - IssueDiagnosisOutput - The output type for the diagnoseIssue function, including a diagnosis and suggested services.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IssueDiagnosisInputSchema = z.object({
  issueDescription: z.string().describe('A detailed description of the AC or electrical issue.'),
});
export type IssueDiagnosisInput = z.infer<typeof IssueDiagnosisInputSchema>;

const IssueDiagnosisOutputSchema = z.object({
  diagnosis: z.string().describe('A preliminary diagnosis of the issue.'),
  suggestedServices: z.array(z.string()).describe('A list of relevant services that could address the issue.'),
});
export type IssueDiagnosisOutput = z.infer<typeof IssueDiagnosisOutputSchema>;

export async function diagnoseIssue(input: IssueDiagnosisInput): Promise<IssueDiagnosisOutput> {
  return diagnoseIssueFlow(input);
}

const prompt = ai.definePrompt({
  name: 'issueDiagnosisPrompt',
  model: 'googleai/gemini-2.5-flash',
  input: {schema: IssueDiagnosisInputSchema},
  output: {schema: IssueDiagnosisOutputSchema},
  prompt: `You are an AI assistant that helps diagnose AC and electrical issues based on user descriptions.

  Based on the following issue description, provide a preliminary diagnosis and suggest relevant services.

  Issue Description: {{{issueDescription}}}

  Format your response as a JSON object with "diagnosis" and "suggestedServices" fields. "suggestedServices" should be an array of strings.  Use clear and concise language.
`,
});

const diagnoseIssueFlow = ai.defineFlow(
  {
    name: 'diagnoseIssueFlow',
    inputSchema: IssueDiagnosisInputSchema,
    outputSchema: IssueDiagnosisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
