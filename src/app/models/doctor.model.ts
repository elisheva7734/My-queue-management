export type DoctorTag = 'ילדים' | 'מבוגרים' | 'שיננית';

export interface Doctor {
  id: number;
  name: string;
  tag: DoctorTag;
  description: string;
}

export interface Appointment {
  doctorId: number;
  patientName: string;
  date: string;
  time: string;
}
