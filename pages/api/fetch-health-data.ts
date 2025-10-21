import type { NextApiRequest, NextApiResponse } from 'next';

export interface HospitalUtilization {
  state: string;
  date: string;
  inpatient_beds_used_covid: number;
  total_adult_patients_hospitalized_confirmed_covid: number;
  staffed_adult_icu_bed_occupancy: number;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<HospitalUtilization[] | { error: string }>
) {
  try {
    const response = await fetch(process.env.HEALTH_API_URL as string);
    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.statusText}`);
    }

    const raw = await response.json();

    const data: HospitalUtilization[] = raw.map((entry: Record<string, unknown>) => ({
      state: String(entry.state ?? 'Unknown'),
      date: String(entry.date ?? 'Unknown'),
      inpatient_beds_used_covid: parseInt(String(entry.inpatient_beds_used_covid)) || 0,
      total_adult_patients_hospitalized_confirmed_covid:
        parseInt(String(entry.total_adult_patients_hospitalized_confirmed_covid)) || 0,
      staffed_adult_icu_bed_occupancy:
        parseInt(String(entry.staffed_adult_icu_bed_occupancy)) || 0,
    }));

    res.status(200).json(data);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Fetch error:', message);
    res.status(500).json({ error: 'Unable to fetch HealthData.gov data' });
  }
}