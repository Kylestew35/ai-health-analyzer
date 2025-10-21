import { HospitalUtilization, HealthInsight } from '../types/health';

export async function getOpenAIInsight(data: HospitalUtilization): Promise<HealthInsight> {
  const prompt = `
You are a clinical AI assistant. Analyze the following hospital utilization metrics and generate:
- A brief summary
- A risk score from 0 to 100
- Suggested ICD-10 codes
- Whether the case should be flagged for review

Data:
State: ${data.state}
Date: ${data.date}
Inpatient Beds Used for COVID: ${data.inpatient_beds_used_covid}
Confirmed COVID Hospitalizations: ${data.total_adult_patients_hospitalized_confirmed_covid}
ICU Bed Occupancy: ${data.staffed_adult_icu_bed_occupancy}
`;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
    }),
  });

  const json = await response.json();
  const content = json.choices?.[0]?.message?.content || '';

  // Basic parsing (you can improve this later)
  const summaryMatch = content.match(/Summary:\s*(.*)/i);
  const riskMatch = content.match(/Risk Score:\s*(\d+)/i);
  const icdMatch = content.match(/ICD-10 Codes:\s*(.*)/i);
  const flagMatch = content.match(/Flagged:\s*(Yes|No)/i);

  return {
    summary: summaryMatch?.[1] || 'No summary available',
    riskScore: parseInt(riskMatch?.[1] || '0'),
    icdSuggestions: icdMatch?.[1]?.split(',').map((code: string) => code.trim()) || [],
    flagged: flagMatch?.[1]?.toLowerCase() === 'yes',
  };
}