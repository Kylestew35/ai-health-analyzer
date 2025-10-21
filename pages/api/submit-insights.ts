import type { NextApiRequest, NextApiResponse } from 'next';
import { HealthInsight } from '../../types/health';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ success: boolean; message: string } | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const insight: HealthInsight = req.body;

    const response = await fetch('https://httpbin.org/post', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(insight),
    });

    if (!response.ok) {
      throw new Error(`Mock submission failed: ${response.statusText}`);
    }

    res.status(200).json({ success: true, message: 'Insight submitted successfully' });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Submission error:', message);
    res.status(500).json({ error: 'Failed to submit insight' });
  }
}