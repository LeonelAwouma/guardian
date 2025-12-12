'use server';

/**
 * @fileOverview AI-powered threat analysis flow for detecting deepfakes and scams.
 *
 * - aiThreatAnalysis - The main function to analyze media for potential threats.
 * - AIThreatAnalysisInput - The input type for the aiThreatAnalysis function.
 * - AIThreatAnalysisOutput - The return type for the aiThreatAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIThreatAnalysisInputSchema = z.object({
  mediaDataUri: z
    .string()
    .describe(
      "The media file (video, image, or audio) to be analyzed, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
    ),
});
export type AIThreatAnalysisInput = z.infer<typeof AIThreatAnalysisInputSchema>;

const AIThreatAnalysisOutputSchema = z.object({
  riskScore: z
    .number()
    .describe('The overall risk score (0-100) indicating the likelihood of the media being a deepfake or scam.'),
  analysisReport: z.string().describe('A detailed analysis report explaining the findings and potential risks.'),
  sourceReliabilityInsights:
    z.string().describe('Insights on when to include certain information about a source when rating its accuracy.'),
});
export type AIThreatAnalysisOutput = z.infer<typeof AIThreatAnalysisOutputSchema>;

export async function aiThreatAnalysis(input: AIThreatAnalysisInput): Promise<AIThreatAnalysisOutput> {
  return aiThreatAnalysisFlow(input);
}

const aiThreatAnalysisPrompt = ai.definePrompt({
  name: 'aiThreatAnalysisPrompt',
  input: {schema: AIThreatAnalysisInputSchema},
  output: {schema: AIThreatAnalysisOutputSchema},
  prompt: `You are an AI expert specializing in detecting deepfakes and online scams. Analyze the provided media and generate a risk score and detailed report.

Analyze the media provided here: {{media url=mediaDataUri}}

Consider these aspects during the analysis:
- Inconsistencies in visual and audio elements.
- Source reliability and reputation.
- Unusual patterns or manipulations.

Based on your analysis, provide a risk score (0-100) and a detailed report explaining your findings. Also, provide insights on when to include certain information about a source when rating its accuracy.

Output the data in JSON format.`,
});

const aiThreatAnalysisFlow = ai.defineFlow(
  {
    name: 'aiThreatAnalysisFlow',
    inputSchema: AIThreatAnalysisInputSchema,
    outputSchema: AIThreatAnalysisOutputSchema,
  },
  async input => {
    const {output} = await aiThreatAnalysisPrompt(input);
    return output!;
  }
);
