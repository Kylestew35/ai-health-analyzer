export interface Vitals {
  heartRate: number;
  bloodPressure: string;
  temperature: number;
  respiratoryRate: number;
}

export interface VisitNote {
  date: string;
  note: string;
}

export interface PatientData {
  id: string;
  name: string;
  age: number;
  vitals: Vitals;
  visitNotes: VisitNote[];
}
export interface ChronicConditionProfile {
  state: string;
  county: string;
  ageGroup: string;
  condition: string;
  prevalence: number;
  utilizationRate: number;
}

export interface HospitalUtilization {
  state: string;
  date: string;
  inpatient_beds_used_covid: number;
  total_adult_patients_hospitalized_confirmed_covid: number;
  staffed_adult_icu_bed_occupancy: number;
}

export interface HealthInsight {
  summary: string;
  riskScore: number;
  icdSuggestions: string[];
  flagged: boolean;
}