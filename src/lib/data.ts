
import type { User, Doctor, Reminder, HealthRecord, Testimonial, FAQ, ChatMessage } from './types';

export const mockHealthRecords: HealthRecord[] = [
  { id: 'rec1', type: 'Allergy', description: 'Pollen', date: '2010-05-15' },
  { id: 'rec2', type: 'Prescription', description: 'Amoxicillin 500mg', date: '2023-01-20', doctorName: 'Dr. Ben Carter' },
  { id: 'rec3', type: 'Vaccination', description: 'COVID-19 (Pfizer) - Booster', date: '2022-12-01' },
  { id: 'rec4', type: 'Vital', description: 'Blood Pressure: 120/80 mmHg', date: '2023-03-10' },
  { id: 'rec5', type: 'Visit', description: 'Annual Check-up', date: '2023-03-10', doctorName: 'Dr. Evelyn Reed' },
  { id: 'rec6', type: 'Allergy', description: 'Peanuts', date: '2005-08-22' },
  { id: 'rec13', type: 'Prescription', description: 'Atorvastatin 20mg', date: '2023-04-01', doctorName: 'Dr. Evelyn Reed' },
  { id: 'rec14', type: 'Other', description: 'Minor surgery on left hand', date: '2019-11-05' },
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
  {
    id: 'user3',
    name: 'Michael Johnson',
    email: 'michael.johnson@example.com',
    age: 52,
    gender: 'Male',
    emergencyContact: 'Sarah Johnson - 555-0103',
    healthRecords: [
        { id: 'rec9', type: 'Visit', description: 'Consultation for knee pain', date: '2023-05-20', doctorName: 'Dr. Alex Chen' },
        { id: 'rec10', type: 'Prescription', description: 'Naproxen 500mg', date: '2023-05-20', doctorName: 'Dr. Alex Chen' },
    ],
  },
  {
    id: 'user4',
    name: 'Emily Davis',
    email: 'emily.davis@example.com',
    age: 28,
    gender: 'Female',
    emergencyContact: 'Robert Davis - 555-0104',
    healthRecords: [
        { id: 'rec11', type: 'Vaccination', description: 'Tetanus Shot', date: '2021-08-14' },
    ],
  },
  {
    id: 'user5',
    name: 'Chris Martinez',
    email: 'chris.martinez@example.com',
    age: 67,
    gender: 'Male',
    emergencyContact: 'Maria Martinez - 555-0105',
    healthRecords: [
        { id: 'rec12', type: 'Vital', description: 'Cholesterol check: Total 190 mg/dL', date: '2023-04-01' },
    ],
  },
];

export const mockDoctors: Doctor[] = [
  { id: 'doc1', name: 'Dr. Evelyn Reed', email: 'evelyn.reed@clinic.com', specialization: 'Cardiology', licenseId: 'DOC12345', rating: 4.8, reviews: 132 },
  { id: 'doc2', name: 'Dr. Ben Carter', email: 'ben.carter@clinic.com', specialization: 'General Practice', licenseId: 'DOC67890', rating: 4.5, reviews: 89 },
  { id: 'doc3', name: 'Dr. Alex Chen', email: 'alex.chen@clinic.com', specialization: 'Orthopedics', licenseId: 'DOC54321', rating: 4.9, reviews: 215 },
  { id: 'doc4', name: 'Dr. Maria Garcia', email: 'maria.garcia@clinic.com', specialization: 'Pediatrics', licenseId: 'DOC98765', rating: 4.7, reviews: 76 },
];

export const mockReminders: Reminder[] = [
  { id: 'rem1', description: 'Take morning medication', date: '2024-08-15', time: '08:00' },
  { id: 'rem2', description: 'Appointment with Dr. Reed', date: '2024-8-20', time: '10:30' },
  { id: 'rem3', description: 'Annual blood test', date: '2024-09-01', time: '09:00' },
];

export const mockTestimonials: Testimonial[] = [
    {
      id: 'test1',
      name: 'Sarah L.',
      role: 'Working Mom',
      quote: 'CareHub has been a lifesaver for managing my family\'s health records. Everything is organized and accessible right from my phone!',
    },
    {
      id: 'test2',
      name: 'David R.',
      role: 'Chronic Patient',
      quote: 'As someone who visits multiple specialists, having all my records in one place is incredibly helpful. My doctors love it too.',
    },
    {
      id: 'test3',
      name: 'Dr. Emily Carter',
      role: 'Cardiologist',
      quote: 'The AI summary feature is a game-changer. It gives me a quick and accurate overview of a new patient\'s history, saving valuable time.',
    },
     {
      id: 'test4',
      name: 'Mark T.',
      role: 'Fitness Enthusiast',
      quote: 'I use CareHub to track my vitals and share them with my GP. It\'s simple, secure, and keeps me motivated to stay healthy.',
    },
     {
      id: 'test5',
      name: 'Chloe G.',
      role: 'Caregiver',
      quote: 'Managing my elderly parent\'s health was stressful. CareHub streamlined everything, from appointments to prescriptions.',
    },
  ];
  
  export const mockFaqs: FAQ[] = [
    {
      id: 'faq1',
      question: 'Is my health data secure on CareHub?',
      answer: 'Absolutely. We use state-of-the-art encryption and security protocols to ensure your data is always protected. Your privacy is our top priority.',
    },
    {
      id: 'faq2',
      question: 'Can I share my records with my doctor?',
      answer: 'Yes! You can easily export your records as a PDF or CSV file to share with any healthcare provider, even if they don\'t use CareHub.',
    },
    {
      id: 'faq3',
      question: 'How does the AI summary work?',
      answer: 'Our advanced AI analyzes your uploaded health records to generate a concise, easy-to-read summary of your medical history, highlighting key events and conditions for your doctor.',
    },
    {
      id: 'faq4',
      question: 'Is there a mobile app?',
      answer: 'CareHub is a fully responsive web application, which means it works beautifully on any device, including your smartphone and tablet, without needing to download anything.',
    },
     {
      id: 'faq5',
      question: 'What does it cost to use CareHub?',
      answer: 'CareHub offers a comprehensive free tier for individual users to manage their health. We also have premium plans for advanced features and family accounts.',
    },
  ];

  export const mockChatMessages: ChatMessage[] = [
    { id: 'msg1', senderId: 'user1', receiverId: 'doc1', text: 'Hi Dr. Reed, I had a question about my new prescription.', timestamp: '2023-06-01T10:00:00Z' },
    { id: 'msg2', senderId: 'doc1', receiverId: 'user1', text: 'Of course, John. What can I help you with?', timestamp: '2023-06-01T10:01:00Z' },
    { id: 'msg3', senderId: 'user1', receiverId: 'doc1', text: 'I\'m feeling a bit dizzy after taking it. Is that a normal side effect?', timestamp: '2023-06-01T10:02:00Z' },
    { id: 'msg4', senderId: 'doc1', receiverId: 'user1', text: 'It can be for some patients initially. Let\'s monitor it. If it persists for more than a day, please let me know. Make sure to take it with food.', timestamp: '2023-06-01T10:03:00Z' },
    { id: 'msg5', senderId: 'user1', receiverId: 'doc1', text: 'Okay, will do. Thanks, doctor!', timestamp: '2023-06-01T10:04:00Z' },
  ];
