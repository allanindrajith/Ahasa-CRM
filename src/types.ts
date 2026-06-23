export type Role = 'Super Admin' | 'Consultant' | 'Admissions Officer' | 'Finance Staff';

export interface CommentEntry {
  id: string;
  author: string;
  text: string;
  timestamp: string;
  stageName?: string;
}

export interface DocumentEntry {
  id: string;
  name: string;
  type: 'Passport' | 'IELTS Certificate' | 'Degree Certificate' | 'Bank Statement' | 'SOP' | 'Visa Approval Letter' | 'Other';
  status: 'Pending' | 'Uploaded' | 'Approved' | 'Rejected';
  fileSize?: string;
  version: number;
  uploadedAt?: string;
  expiryDate?: string;
  ocrExtractedText?: string;
}

export interface PaymentEntry {
  id: string;
  studentId: string;
  studentName: string;
  purpose: 'Registration Fee' | 'University Application Fee' | 'Tuition Installment' | 'Visa Service Charge' | 'Refund';
  amount: number;
  paymentMethod: 'Online Transfer' | 'Card Payment' | 'HNB Bank Deposit' | 'Bank Draft' | 'Cash';
  status: 'Pending' | 'Partial' | 'Paid' | 'Refunded' | 'Overdue';
  receiptUrl?: string; // Simulated link / base64 string
  createdDate: string;
  updatedDate: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  interestedCountry: string;
  educationQualification: string;
  preferredIntake: string;
  ieltsStatus: 'Academic' | 'General' | 'Not Taken' | 'Booked';
  assignedConsultant: string;
  lastFollowUpDate: string;
  status: 'New' | 'Attempted' | 'Contacted' | 'Converted' | 'Duplicate' | 'Not Interested';
  comments: CommentEntry[];
  platform: 'Facebook' | 'Google Ads' | 'WhatsApp Direct' | 'Landing Page' | 'Instagram' | 'LinkedIn';
  whichAd?: string;
  createdDate: string;
}

export interface UniversityProgram {
  id: string;
  country: string;
  university: string;
  name: string;
  degreeType: 'Bachelor' | 'Master' | 'PhD';
  ieltsRequirement: string;
  gpaRequirement: string;
  tuitionFeesRaw: number;
  tuitionFeesFormatted: string;
  intakeDates: string[];
  requiredDocuments: string[];
  scholarshipInfo: string;
  duration: string;
  campusDetails: string;
}

export interface Task {
  id: string;
  title: string;
  category: 'Admissions' | 'Finance' | 'Consultant follow-up' | 'Digital media' | 'Documentation';
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'In Progress' | 'Completed';
  deadline: string;
  assignedTo: string;
  studentId?: string;
  commentsCount: number;
  createdDate: string;
}

export interface Student {
  id: string; // "STU-XXXX"
  name: string;
  phone: string;
  email: string;
  dob: string;
  passportNo: string;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  city: string;
  country: string; // Target country (e.g. Lithuania, Sweden, etc)
  university: string; // Target University
  program: string; // Target Program
  intake: string; // Selected intake (e.g. Sep 2026)
  ieltsScore: string;
  gpa: string;
  stage:
    | 'Lead Received'
    | 'Inquiry'
    | 'Consultation Completed'
    | 'Documents Pending'
    | 'Documents Submitted'
    | 'University Applied'
    | 'Offer Letter Received'
    | 'Tuition Paid'
    | 'Visa Applied'
    | 'Visa Approved'
    | 'Flight Booked'
    | 'Completed';
  assignedConsultant: string;
  admissionsOfficer: string;
  lastFollowUp: string;
  createdDate: string;
  updatedDate: string;
  comments: CommentEntry[];
  documents: DocumentEntry[];
  payments: PaymentEntry[];
  // Financial advice breakdown
  financialAdvice?: {
    tuitionFeeBreakdown: string;
    livingExpensesAnnual: number;
    visaCostEstimate: number;
    installmentPlan: string;
    internalComments: string;
    status: 'Draft' | 'Finalized' | 'Approved';
    updatedAt: string;
  };
}

export interface SystemNotification {
  id: string;
  title: string;
  description: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  timestamp: string;
  read: boolean;
}
