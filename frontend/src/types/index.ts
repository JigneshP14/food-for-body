export interface CoachProfile {
  id: string;
  fullName: string;
  specializations: string[];
  qualifications: string[];
}

export interface ProgressPoint {
  date: string;
  weight: number;
}
