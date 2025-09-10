
export type HealthRecordType = 'Allergy' | 'Prescription' | 'Vaccination' | 'Visit' | 'Vital' | 'Other';

export type HealthRecord = {
  id: string;
  type: HealthRecordType;
  description: string;
  date: string;
  doctorName?: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  emergencyContact: string;
  healthRecords: HealthRecord[];
};

export type Doctor = {
  id: string;
  name: string;
  email: string;
  specialization: string;
  licenseId: string;
  rating: number;
  reviews: number;
};

export type Reminder = {
  id: string;
  description: string;
  date: string;
  time: string;
};

export type Testimonial = {
    id: string;
    name: string;
    role: string;
    quote: string;
};

export type FAQ = {
    id: string;
    question: string;
    answer: string;
};

export type ChatMessage = {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
};
