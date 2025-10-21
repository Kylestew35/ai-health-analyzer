import type { NextApiRequest, NextApiResponse } from 'next';
import { HospitalUtilization, HealthInsight } from '../../types/health';
import { getOpenAIInsight } from '../../lib/openai';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<HealthInsight | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const input: HospitalUtilization = req.body;
    const insight = await getOpenAIInsight(input);
    res.status(200).json(insight);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('OpenAI error:', message);
    res.status(500).json({ error: 'Failed to analyze health data' });
  }
}