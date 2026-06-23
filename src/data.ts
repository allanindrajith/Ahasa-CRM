import { Student, Lead, UniversityProgram, Task, PaymentEntry, SystemNotification } from './types';

export const INITIAL_PROGRAMS: UniversityProgram[] = [
  {
    id: 'PROG-01',
    country: 'Lithuania',
    university: 'Vilnius Gediminas Technical University',
    name: 'BSc in Transport Logistics',
    degreeType: 'Bachelor',
    ieltsRequirement: '5.5 minimum (Academic)',
    gpaRequirement: '2.5 / 4.0 minimum',
    tuitionFeesRaw: 2800,
    tuitionFeesFormatted: '€2,800/year',
    intakeDates: ['September 2026', 'February 2027'],
    requiredDocuments: ['Secondary School Certificate', 'Academic Transcript', 'Passport Copy', 'English Proficiency Test'],
    scholarshipInfo: 'Up to 25% tuition fee waiver for academic excellence.',
    duration: '3.5 Years',
    campusDetails: 'Vilnius Main Campus, Saulėtekis Avenue'
  },
  {
    id: 'PROG-02',
    country: 'Lithuania',
    university: 'Vilnius Gediminas Technical University',
    name: 'MSc in Civil Engineering',
    degreeType: 'Master',
    ieltsRequirement: '6.0 minimum (Academic)',
    gpaRequirement: '3.0 / 4.0 minimum',
    tuitionFeesRaw: 3900,
    tuitionFeesFormatted: '€3,900/year',
    intakeDates: ['September 2026'],
    requiredDocuments: ['Bachelor\'s Diploma', 'Academic Transcript', 'Motivation Letter', 'Recommendation Letters'],
    scholarshipInfo: 'State-funded scholarship opportunities for international applicants.',
    duration: '2 Years',
    campusDetails: 'Faculty of Civil Engineering, Vilnius'
  },
  {
    id: 'PROG-03',
    country: 'Lithuania',
    university: 'Mykolas Romeris University',
    name: 'BSc in Informatics and Digital Technologies',
    degreeType: 'Bachelor',
    ieltsRequirement: '5.5 minimum',
    gpaRequirement: '2.3 / 4.0 minimum',
    tuitionFeesRaw: 3100,
    tuitionFeesFormatted: '€3,100/year',
    intakeDates: ['September 2026'],
    requiredDocuments: ['High School Diploma', 'SOP', 'Passport Copy'],
    scholarshipInfo: '10% region discount for South Asian students.',
    duration: '3 Years',
    campusDetails: 'MRU Vilnius Campus'
  },
  {
    id: 'PROG-04',
    country: 'Sweden',
    university: 'Chalmers University of Technology',
    name: 'MSc in Software Engineering',
    degreeType: 'Master',
    ieltsRequirement: '6.5 minimum (no band less than 6.0)',
    gpaRequirement: '3.2 / 4.0 minimum',
    tuitionFeesRaw: 145000,
    tuitionFeesFormatted: 'SEK 145,000/year',
    intakeDates: ['Autumn 2026'],
    requiredDocuments: ['Bachelor\'s degree in CS/SE', 'SOP', 'Syllabus descriptions', 'Passport'],
    scholarshipInfo: 'Avancez Scholarships cover 75% of tuition fees.',
    duration: '2 Years',
    campusDetails: 'Johanneberg Campus, Gothenburg'
  },
  {
    id: 'PROG-05',
    country: 'Sweden',
    university: 'Halmstad University',
    name: 'MSc in Mechanical Engineering',
    degreeType: 'Master',
    ieltsRequirement: '6.5 minimum',
    gpaRequirement: '3.0 / 4.0 minimum',
    tuitionFeesRaw: 130000,
    tuitionFeesFormatted: 'SEK 130,000/year',
    intakeDates: ['Autumn 2026', 'Spring 2027'],
    requiredDocuments: ['Bachelor diploma', 'English certificate', 'Transcripts'],
    scholarshipInfo: 'Halmstad University Scholarship offers 30% discount.',
    duration: '2 Years',
    campusDetails: 'Main Campus, Halmstad'
  },
  {
    id: 'PROG-06',
    country: 'Australia',
    university: 'University of Technology Sydney (UTS)',
    name: 'Master of Information Technology',
    degreeType: 'Master',
    ieltsRequirement: '6.5 minimum (no band less than 6.0)',
    gpaRequirement: '2.8 / 4.0 minimum',
    tuitionFeesRaw: 38200,
    tuitionFeesFormatted: 'AUD $38,200/year',
    intakeDates: ['July 2026', 'February 2027'],
    requiredDocuments: ['Degree Certificate', 'Academic transcripts', 'CV/Resume', 'IELTS certificate'],
    scholarshipInfo: 'South Asia Postgraduate Academic Excellence Scholarship (LKR equal value available).',
    duration: '2 Years',
    campusDetails: 'City Campus, Broadway, Sydney'
  },
  {
    id: 'PROG-07',
    country: 'Australia',
    university: 'La Trobe University',
    name: 'Bachelor of Business Administration',
    degreeType: 'Bachelor',
    ieltsRequirement: '6.0 (no band less than 5.5)',
    gpaRequirement: '2.5 / 4.0 minimum',
    tuitionFeesRaw: 35000,
    tuitionFeesFormatted: 'AUD $35,000/year',
    intakeDates: ['March 2026', 'July 2026', 'November 2026'],
    requiredDocuments: ['High School transcripts', 'Proof of funds', 'Statement of Purpose'],
    scholarshipInfo: 'Up to 30% La Trobe International Scholarship for South Asian nationals.',
    duration: '3 Years',
    campusDetails: 'Melbourne Bundoora Campus'
  },
  {
    id: 'PROG-08',
    country: 'Canada',
    university: 'University of British Columbia',
    name: 'BSc in Computer Science',
    degreeType: 'Bachelor',
    ieltsRequirement: '6.5 minimum',
    gpaRequirement: '3.4 / 4.0',
    tuitionFeesRaw: 42500,
    tuitionFeesFormatted: 'CAD $42,500/year',
    intakeDates: ['September 2026'],
    requiredDocuments: ['High School Transcripts', 'English proficiency', 'Extracurricular portfolio'],
    scholarshipInfo: 'International Major Entrance Scholarship.',
    duration: '4 Years',
    campusDetails: 'Vancouver Campus, BC'
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'LD-901',
    name: 'Dananja Perera',
    phone: '077 441 6638',
    email: 'dananja@gmail.com',
    interestedCountry: 'Greece',
    educationQualification: 'Bachelor degree',
    preferredIntake: 'Europe 2026',
    ieltsStatus: 'Academic',
    assignedConsultant: 'Viraj',
    lastFollowUpDate: '2026-05-27',
    status: 'New',
    platform: 'Facebook',
    whichAd: 'Greece Study Ad V2',
    createdDate: '2026-05-27T10:09:00Z',
    comments: [
      {
        id: 'c1',
        author: 'System',
        text: 'Lead imported from Facebook Ads Form automatically.',
        timestamp: '2026-05-27T10:09:00Z'
      }
    ]
  },
  {
    id: 'LD-902',
    name: 'Kavindu Silva',
    phone: '076 234 5678',
    email: 'kavindu.silva@gmail.com',
    interestedCountry: 'United Kingdom',
    educationQualification: 'BSc in IT',
    preferredIntake: 'UK Universities 2026',
    ieltsStatus: 'Booked',
    assignedConsultant: 'Viraj',
    lastFollowUpDate: '2026-05-26',
    status: 'Contacted',
    platform: 'Facebook',
    whichAd: 'UK Master Campaign',
    createdDate: '2026-05-26T14:15:00Z',
    comments: [
      {
        id: 'c2',
        author: 'Viraj',
        text: 'Called and discussed. Highly interested in London universities. Sending brochure via WhatsApp.',
        timestamp: '2026-05-26T15:00:00Z'
      }
    ]
  },
  {
    id: 'LD-903',
    name: 'Sadeepa Fernando',
    phone: '075 345 6789',
    email: 'sadeepa.fernando@gmail.com',
    interestedCountry: 'Canada',
    educationQualification: 'Diploma in Business',
    preferredIntake: 'Canada Study Ad',
    ieltsStatus: 'Not Taken',
    assignedConsultant: 'Viraj',
    lastFollowUpDate: '2026-05-26',
    status: 'Attempted',
    platform: 'Instagram',
    whichAd: 'Canada Fast-track',
    createdDate: '2026-05-26T15:05:00Z',
    comments: [
      {
        id: 'c3',
        author: 'Viraj',
        text: 'Phone rang twice, no answer. Left a WhatsApp message.',
        timestamp: '2026-05-26T16:11:00Z'
      }
    ]
  },
  {
    id: 'LD-904',
    name: 'Vimukthi Jayawardena',
    phone: '071 456 7890',
    email: 'vimukthi.j@gmail.com',
    interestedCountry: 'New Zealand',
    educationQualification: 'BEng (Mechanical)',
    preferredIntake: 'New Zealand Intake',
    ieltsStatus: 'Academic',
    assignedConsultant: 'Viraj',
    lastFollowUpDate: '2026-05-25',
    status: 'Converted',
    platform: 'Facebook',
    whichAd: 'NZ Study Pathway',
    createdDate: '2026-05-25T16:45:00Z',
    comments: [
      {
        id: 'c4',
        author: 'Viraj',
        text: 'Interested in PG Diploma. Converting to Inquiry.',
        timestamp: '2026-05-25T17:30:00Z'
      }
    ]
  },
  {
    id: 'LD-905',
    name: 'Hasini Wijesinghe',
    phone: '070 567 8901',
    email: 'hasini.wijesinghe@gmail.com',
    interestedCountry: 'Ireland',
    educationQualification: 'BSc in Nursing',
    preferredIntake: 'Ireland Study Program',
    ieltsStatus: 'Academic',
    assignedConsultant: 'Dananja',
    lastFollowUpDate: '2026-05-25',
    status: 'Contacted',
    platform: 'Google Ads',
    whichAd: 'Ireland MSc Post-study Work',
    createdDate: '2026-05-25T11:22:00Z',
    comments: [
      {
        id: 'c5',
        author: 'Dananja',
        text: 'Requested info about nursing pathways in Ireland. Discussing financial requirements.',
        timestamp: '2026-05-25T12:00:00Z'
      }
    ]
  }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'STU-587',
    name: 'Manappuruma Pasan Janendra',
    phone: '0712322878',
    email: 'pasanjanendra@gmail.com',
    dob: '1998-04-10',
    passportNo: 'NB3390173',
    gender: 'Male',
    address: 'No.167B, Kalutara Rd, Moronthuduwa',
    city: 'Panadura',
    country: 'Lithuania',
    university: 'Vilnius Gediminas Technical University',
    program: 'BSc in Transport Logistics',
    intake: 'September 2026',
    ieltsScore: '6.0',
    gpa: '3.2',
    stage: 'Documents Pending',
    assignedConsultant: 'Viraj',
    admissionsOfficer: 'Tashiya',
    lastFollowUp: '2026-05-27',
    createdDate: '2026-05-26T15:29:25Z',
    updatedDate: '2026-05-27T12:15:00Z',
    comments: [
      {
        id: 'com-1',
        author: 'Tashiya',
        text: 'Document checklist sent to client on WhatsApp.',
        timestamp: '2026-05-26T15:35:19Z',
        stageName: 'Documents Pending'
      },
      {
        id: 'com-2',
        author: 'Tashiya',
        text: 'Send reminder email to submit raw transcripts.',
        timestamp: '2026-05-26T18:15:47Z',
        stageName: 'Documents Pending'
      },
      {
        id: 'com-3',
        author: 'Viraj',
        text: 'Called student. They will upload passport copy and AL certificate of results tomorrow.',
        timestamp: '2026-05-27T09:18:14Z',
        stageName: 'Documents Pending'
      }
    ],
    documents: [
      {
        id: 'doc-101',
        name: 'Passport_Scan_Pasan.pdf',
        type: 'Passport',
        status: 'Uploaded',
        fileSize: '1.8 MB',
        version: 1,
        uploadedAt: '2026-05-27T10:00:00Z',
        expiryDate: '2032-12-15',
        ocrExtractedText: 'REPUBLIC OF SRI LANKA PASSPORT NO: NB3390173 - HOLDER: MANAPPURUMA PASAN JANENDRA - DOB: 10 APR 1998'
      },
      {
        id: 'doc-102',
        name: 'IELTS_Report_Academic.pdf',
        type: 'IELTS Certificate',
        status: 'Pending',
        version: 1
      },
      {
        id: 'doc-103',
        name: 'SOP_Draft_v1.docx',
        type: 'SOP',
        status: 'Uploaded',
        fileSize: '450 KB',
        version: 1,
        uploadedAt: '2026-05-27T11:20:00Z'
      }
    ],
    payments: [
      {
        id: 'PAY-1001',
        studentId: 'STU-587',
        studentName: 'Manappuruma Pasan Janendra',
        purpose: 'Registration Fee',
        amount: 35000,
        paymentMethod: 'Online Transfer',
        status: 'Paid',
        receiptUrl: '#',
        createdDate: '2026-05-26T15:30:00Z',
        updatedDate: '2026-05-26T15:45:00Z'
      }
    ],
    financialAdvice: {
      tuitionFeeBreakdown: 'Tuition Fee: €2,800/year\nRegistration and application processing charges: LKR 35,000 \nEmbassy Visa process fee: €120\nCourier fees for physical application: LKR 12,000',
      livingExpensesAnnual: 5500, // EUR
      visaCostEstimate: 120, // EUR
      installmentPlan: 'Installment 1: €1,400 (Upon enrollment approval)\nInstallment 2: €1,400 (Before Visa submission)',
      internalComments: 'Student\'s sponsor is his father. Father has solid bank balance of LKR 6.5 Million in Commercial Bank.',
      status: 'Approved',
      updatedAt: '2026-05-27T11:45:00Z'
    }
  },
  {
    id: 'STU-586',
    name: 'Udani Kaushalya Paragoda Liyanapathiranage',
    phone: '0714774320',
    email: 'udani.paragoda@gmail.com',
    dob: '1999-07-22',
    passportNo: 'NB3853128',
    gender: 'Female',
    address: 'No.54, Temple Road, Panadura',
    city: 'Panadura',
    country: 'Lithuania',
    university: 'Vilnius Gediminas Technical University',
    program: 'BSc in Transport Logistics',
    intake: 'September 2026',
    ieltsScore: '6.5',
    gpa: '3.5',
    stage: 'University Applied',
    assignedConsultant: 'kasun senevirathna',
    admissionsOfficer: 'Tashiya',
    lastFollowUp: '2026-05-25',
    createdDate: '2026-05-22T12:10:10Z',
    updatedDate: '2026-05-25T09:20:00Z',
    comments: [
      {
        id: 'com-4',
        author: 'Tashiya',
        text: 'Applied via VGTU portal. Registration number: VGTU-94821',
        timestamp: '2026-05-24T10:15:00Z',
        stageName: 'University Applied'
      },
      {
        id: 'com-5',
        author: 'kasun senevirathna',
        text: 'Student has paid the application fee directly. Sent receipt copy.',
        timestamp: '2026-05-24T14:30:00Z',
        stageName: 'University Applied'
      }
    ],
    documents: [
      {
        id: 'doc-201',
        name: 'Passport_Udani.pdf',
        type: 'Passport',
        status: 'Approved',
        fileSize: '1.2 MB',
        version: 1,
        uploadedAt: '2026-05-22T13:00:00Z'
      },
      {
        id: 'doc-202',
        name: 'VGTU_Application_Proof.pdf',
        type: 'Other',
        status: 'Uploaded',
        fileSize: '950 KB',
        version: 1,
        uploadedAt: '2026-05-24T11:00:00Z'
      }
    ],
    payments: [
      {
        id: 'PAY-1002',
        studentId: 'STU-586',
        studentName: 'Udani Kaushalya Paragoda Liyanapathiranage',
        purpose: 'Registration Fee',
        amount: 35000,
        paymentMethod: 'Online Transfer',
        status: 'Paid',
        createdDate: '2026-05-22T12:30:00Z',
        updatedDate: '2026-05-22T13:00:00Z'
      },
      {
        id: 'PAY-1003',
        studentId: 'STU-586',
        studentName: 'Udani Kaushalya Paragoda Liyanapathiranage',
        purpose: 'University Application Fee',
        amount: 15000,
        paymentMethod: 'HNB Bank Deposit',
        status: 'Paid',
        createdDate: '2026-05-24T09:15:00Z',
        updatedDate: '2026-05-24T12:00:00Z'
      }
    ],
    financialAdvice: {
      tuitionFeeBreakdown: 'Tuition Fee: €2,800/year\nApplication portal charge: €100',
      livingExpensesAnnual: 5500,
      visaCostEstimate: 120,
      installmentPlan: 'Paid full application fee.',
      internalComments: 'Self-sponsored with uncle as joint guarantee. Adequate savings shown.',
      status: 'Approved',
      updatedAt: '2026-05-22T14:00:00Z'
    }
  },
  {
    id: 'STU-585',
    name: 'Hewage Shaminda Dayanitha',
    phone: '0714416638',
    email: 'hsd@outlook.com',
    dob: '2000-11-05',
    passportNo: 'NB3430058v',
    gender: 'Male',
    address: 'No.87, Galle Road, Panadura',
    city: 'Panadura',
    country: 'Lithuania',
    university: 'Mykolas Romeris University',
    program: 'BSc in Informatics and Digital Technologies',
    intake: 'September 2026',
    ieltsScore: '5.5',
    gpa: '2.8',
    stage: 'Inquiry',
    assignedConsultant: 'kasun senevirathna',
    admissionsOfficer: 'Unassigned',
    lastFollowUp: '2026-05-20',
    createdDate: '2026-05-20T16:40:00Z',
    updatedDate: '2026-05-27T09:00:00Z',
    comments: [
      {
        id: 'com-6',
        author: 'kasun senevirathna',
        text: 'Initial telephone session completed. Prefers MRU Lithuania for digital tech degree.',
        timestamp: '2026-05-20T17:15:00Z'
      }
    ],
    documents: [],
    payments: []
  },
  {
    id: 'STU-133',
    name: 'Pradeep Senadhilankara',
    phone: '0772344556',
    email: 'pradeep.s@gmail.com',
    dob: '1992-06-14',
    passportNo: 'N88957885',
    gender: 'Male',
    address: 'No. 12, Kottawa Rd, Colombo',
    city: 'Colombo',
    country: 'Sweden',
    university: 'Chalmers University of Technology',
    program: 'MSc in Software Engineering',
    intake: 'Autumn 2026',
    ieltsScore: '7.0',
    gpa: '3.6',
    stage: 'Offer Letter Received',
    assignedConsultant: 'Viraj',
    admissionsOfficer: 'Tashiya',
    lastFollowUp: '2026-05-27',
    createdDate: '2026-04-12T09:15:01Z',
    updatedDate: '2026-05-27T10:35:00Z',
    comments: [
      {
        id: 'com-8',
        author: 'Viraj',
        text: 'Offer letter received from Chalmers. Notified spouse as well. Preparing for tuition payment.',
        timestamp: '2026-05-26T14:32:00Z',
        stageName: 'Offer Letter Received'
      }
    ],
    documents: [
      {
        id: 'doc-301',
        name: 'Passport_Pradeep_Sponsor.pdf',
        type: 'Passport',
        status: 'Approved',
        fileSize: '2.2 MB',
        version: 1,
        uploadedAt: '2026-04-12T10:00:00Z'
      },
      {
        id: 'doc-302',
        name: 'Chalmers_Official_Offer_Letter.pdf',
        type: 'Other',
        status: 'Approved',
        fileSize: '1.4 MB',
        version: 1,
        uploadedAt: '2026-05-26T11:00:00Z'
      }
    ],
    payments: [
      {
        id: 'PAY-1004',
        studentId: 'STU-133',
        studentName: 'Pradeep Senadhilankara',
        purpose: 'Registration Fee',
        amount: 35000,
        paymentMethod: 'Online Transfer',
        status: 'Paid',
        createdDate: '2026-04-12T10:15:00Z',
        updatedDate: '2026-04-12T11:00:00Z'
      }
    ],
    financialAdvice: {
      tuitionFeeBreakdown: 'Student Name: Pradeep Senadhilankara\nApply to Sweden: With Dependent\n\nMain Fund: LKR 12.0 million\nLooking for the external Support.\n\nMain Sponsor: Husband\nBusiness: (Construction Material Selling Business - SL and MLE)\nMonthly LKR 5.0 million rotation (M&K Black trading)\nLand in Kotugodda with 15 perch\nLand at Hettipola with 120 perch\nCar: micro panda\n\nSub Sponsor: Mother\nFD: LKR 2.0 million\nLand with House at Kolaupitiya 20 perch\n\nSub Sponsor: Mother-in-Law\nFD: LKR 6.0 million\n\nSub Sponsor: Sister-in-Law\nFD: LKR 8.0 million\n\nLooking for an Approval.',
      livingExpensesAnnual: 10500, // Euro estimation
      visaCostEstimate: 1500, // SEK approximation
      installmentPlan: 'Installment 1: SEK 145,000 (Full Year Tuition fee)',
      internalComments: 'Highly advanced sponsor and dependent setup. Perfect file for visa approval.',
      status: 'Approved',
      updatedAt: '2026-05-26T09:18:35Z'
    }
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'TSK-101',
    title: 'Follow up with STU-587 (Pasan) student for IELTS pending upload',
    category: 'Consultant follow-up',
    priority: 'High',
    status: 'Pending',
    deadline: '2026-05-30',
    assignedTo: 'Viraj',
    studentId: 'STU-587',
    commentsCount: 3,
    createdDate: '2026-05-26T15:30:00Z'
  },
  {
    id: 'TSK-102',
    title: 'Update current system workflow stages for Europe applicants',
    category: 'Admissions',
    priority: 'Medium',
    status: 'In Progress',
    deadline: '2026-05-31',
    assignedTo: 'Tashiya',
    commentsCount: 1,
    createdDate: '2026-05-25T11:00:00Z'
  },
  {
    id: 'TSK-103',
    title: 'Verify bank statement validation for Sweden dependent files',
    category: 'Finance',
    priority: 'High',
    status: 'Pending',
    deadline: '2026-06-05',
    assignedTo: 'Amitha',
    studentId: 'STU-133',
    commentsCount: 0,
    createdDate: '2026-05-27T08:00:00Z'
  },
  {
    id: 'TSK-104',
    title: 'Design new Greece Study Ad creative templates',
    category: 'Digital media',
    priority: 'Low',
    status: 'Pending',
    deadline: '2026-06-10',
    assignedTo: 'Suresh',
    commentsCount: 1,
    createdDate: '2026-05-27T09:30:00Z'
  },
  {
    id: 'TSK-105',
    title: 'Sort out certified copies of AL certifications for Lithuania bundle',
    category: 'Documentation',
    priority: 'High',
    status: 'Pending',
    deadline: '2026-05-29',
    assignedTo: 'Tashiya',
    studentId: 'STU-586',
    commentsCount: 0,
    createdDate: '2026-05-26T12:00:00Z'
  }
];

export const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: 'NT-01',
    title: 'Lead Auto-Assigned',
    description: 'New FB lead "Dananja Perera" has been auto-assigned to consultant Viraj.',
    type: 'success',
    timestamp: '2026-05-27T10:09:00Z',
    read: false
  },
  {
    id: 'NT-02',
    title: 'Payment Proof Uploaded',
    description: 'STU-587 uploaded Registration Fee receipt for verification.',
    type: 'info',
    timestamp: '2026-05-26T15:30:00Z',
    read: true
  },
  {
    id: 'NT-03',
    title: 'Passport Nearing Expiry Warning',
    description: 'Applicant Udani Kaushalya passport review scheduled next week.',
    type: 'warning',
    timestamp: '2026-05-25T12:00:00Z',
    read: false
  }
];
