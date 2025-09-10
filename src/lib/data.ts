import type { User, Doctor, Reminder, HealthRecord } from './types';

export const mockHealthRecords: HealthRecord[] = [
  { id: 'rec1', type: 'Allergy', description: 'Pollen', date: '2010-05-15' },
  { id: 'rec2', type: 'Prescription', description: 'Amoxicillin 500mg', date: '2023-01-20', doctorName: 'Dr. Evelyn Reed' },
  { id: 'rec3', type: 'Vaccination', description: 'COVID-19 (Pfizer) - Booster', date: '2022-12-01' },
  { id: 'rec4', type: 'Vital', description: 'Blood Pressure: 120/80 mmHg', date: '2023-03-10' },
  { id: 'rec5', type: 'Visit', description: 'Annual Check-up', date: '2023-03-10', doctorName: 'Dr. Evelyn Reed' },
  { id: 'rec6', type: 'Allergy', description: 'Peanuts', date: '2005-08-22' },
];

export const mockUsers: User[] = [
  {
    id: 'user1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    age: 45,
    gender: 'Male',
    emergencyContact: 'Jane Doe - 555-0101',
    healthRecords: mockHealthRecords,
  },
  {
    id: 'user2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    age: 34,
    gender: 'Female',
    emergencyContact: 'John Smith - 555-0102',
    healthRecords: [
      { id: 'rec7', type: 'Prescription', description: 'Ibuprofen 200mg', date: '2023-02-11', doctorName: 'Dr. Ben Carter' },
      { id: 'rec8', type: 'Vaccination', description: 'Flu Shot', date: '2022-10-15' },
    ],
  },
];

export const mockDoctors: Doctor[] = [
  { id: 'doc1', name: 'Dr. Evelyn Reed', email: 'evelyn.reed@clinic.com', specialization: 'Cardiology', licenseId: 'DOC12345' },
  { id: 'doc2', name: 'Dr. Ben Carter', email: 'ben.carter@clinic.com', specialization: 'General Practice', licenseId: 'DOC67890' },
];

export const mockReminders: Reminder[] = [
  { id: 'rem1', description: 'Take morning medication', date: '2024-08-15', time: '08:00' },
  { id: 'rem2', description: 'Appointment with Dr. Reed', date: '2024-08-20', time: '10:30' },
  { id: 'rem3', description: 'Annual blood test', date: '2024-09-01', time: '09:00' },
];
