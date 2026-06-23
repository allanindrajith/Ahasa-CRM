import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Student, Lead, UniversityProgram, Task, PaymentEntry, SystemNotification, Role, CommentEntry, DocumentEntry } from '../types';
import { INITIAL_STUDENTS, INITIAL_LEADS, INITIAL_PROGRAMS, INITIAL_TASKS, INITIAL_NOTIFICATIONS } from '../data';

interface AppContextType {
  role: Role;
  setRole: (role: Role) => void;
  students: Student[];
  setStudents: (students: Student[]) => void;
  leads: Lead[];
  setLeads: (leads: Lead[]) => void;
  programs: UniversityProgram[];
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  notifications: SystemNotification[];
  setNotifications: (notifications: SystemNotification[]) => void;
  selectedStudentId: string | null;
  setSelectedStudentId: (id: string | null) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  
  // State Mutators
  addStudentComment: (studentId: string, text: string, authorName?: string) => void;
  updateStudentStage: (studentId: string, stage: Student['stage'], commentText?: string) => void;
  addStudentDocument: (studentId: string, file: File | { name: string; type: any }, ocrText?: string) => void;
  approveDocument: (studentId: string, docId: string) => void;
  rejectDocument: (studentId: string, docId: string) => void;
  addPaymentProof: (studentId: string, amount: number, purpose: any, method: any) => void;
  updatePaymentStatus: (paymentId: string, status: PaymentEntry['status']) => void;
  convertLeadToInquiry: (leadId: string, remark: string, author: string) => void;
  addLiveLead: (leadData: Partial<Lead>) => void;
  addNewTask: (taskData: Omit<Task, 'id' | 'createdDate' | 'commentsCount'>) => void;
  toggleTaskStatus: (taskId: string) => void;
  updateFinancialAdvice: (studentId: string, adviceText: string, planText: string) => void;
  markNotificationRead: (id: string) => void;
  createStudentFromForm: (studentData: Partial<Student>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>(() => {
    const saved = localStorage.getItem('ahasa_role');
    return (saved as Role) || 'Super Admin';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('ahasa_theme');
    return (saved as 'light' | 'dark') || 'light';
  });

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('ahasa_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('ahasa_leads');
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  const [programs] = useState<UniversityProgram[]>(INITIAL_PROGRAMS);

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('ahasa_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [notifications, setNotifications] = useState<SystemNotification[]>(() => {
    const saved = localStorage.getItem('ahasa_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<string>('dashboard');

  // Persistence triggers
  useEffect(() => {
    localStorage.setItem('ahasa_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('ahasa_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('ahasa_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('ahasa_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('ahasa_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('ahasa_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Shared Helper for notifications
  const pushNotification = (title: string, description: string, type: SystemNotification['type']) => {
    const newNotif: SystemNotification = {
      id: `NT-${Date.now()}`,
      title,
      description,
      type,
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // 1. Add Comment to Applicant
  const addStudentComment = (studentId: string, text: string, authorName?: string) => {
    if (!text.trim()) return;
    const author = authorName || (role === 'Super Admin' ? 'Super Admin' : role || 'Consultant');
    
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const comment: CommentEntry = {
          id: `COM-${Date.now()}`,
          author,
          text,
          timestamp: new Date().toISOString(),
          stageName: s.stage
        };
        return {
          ...s,
          updatedDate: new Date().toISOString(),
          comments: [comment, ...s.comments]
        };
      }
      return s;
    }));
    pushNotification('New Comment Added', `Comment added for Student ID ${studentId} by ${author}`, 'info');
  };

  // 2. Work stage system promotion
  const updateStudentStage = (studentId: string, stage: Student['stage'], commentText?: string) => {
    const author = role === 'Super Admin' ? 'Super Admin' : role || 'Consultant';
    
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const commentsList = [...s.comments];
        if (commentText && commentText.trim() !== '') {
          commentsList.unshift({
            id: `COM-${Date.now()}`,
            author,
            text: commentText,
            timestamp: new Date().toISOString(),
            stageName: stage
          });
        }
        
        commentsList.unshift({
          id: `COM-SYS-${Date.now()}`,
          author: 'System',
          text: `Stage updated from "${s.stage}" to "${stage}"`,
          timestamp: new Date().toISOString(),
          stageName: stage
        });

        // Trigger automatic system tasks based on stage Transitions!
        if (stage === 'Documents Submitted') {
          setTimeout(() => {
            addNewTask({
              title: `Verify academic dossier and documents for ${s.name} (${s.id})`,
              category: 'Documentation',
              priority: 'High',
              status: 'Pending',
              deadline: new Date(Date.now() + 3*24*60*60*1000).toISOString().split('T')[0],
              assignedTo: 'Tashiya',
              studentId: s.id
            });
          }, 100);
        } else if (stage === 'Offer Letter Received') {
          setTimeout(() => {
            addNewTask({
              title: `Initiate tuition invoice billing and sponsor advice for ${s.name} (${s.id})`,
              category: 'Finance',
              priority: 'High',
              status: 'Pending',
              deadline: new Date(Date.now() + 2*24*60*60*1000).toISOString().split('T')[0],
              assignedTo: 'Amitha',
              studentId: s.id
            });
          }, 100);
        }

        return {
          ...s,
          stage,
          updatedDate: new Date().toISOString(),
          comments: commentsList
        };
      }
      return s;
    }));

    pushNotification('Workflow Stage Promoted', `${studentId} advanced to stage: "${stage}"`, 'success');
  };

  // 3. Document Drag & Drop simulation upload
  const addStudentDocument = (studentId: string, file: { name: string; type: any }, ocrText?: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const docExistIndex = s.documents.findIndex(d => d.type === file.type);
        const newDocList = [...s.documents];

        const generatedOcr = ocrText || `EXTRACTED TEXT SCAN: ${file.type.toUpperCase()} / NAME: ${s.name.toUpperCase()} / AUTHENTIC VERIFICATION CODE: ${Math.floor(100000 + Math.random() * 900000)}`;

        if (docExistIndex > -1) {
          // Versioning
          const existing = newDocList[docExistIndex];
          newDocList[docExistIndex] = {
            ...existing,
            name: file.name,
            status: 'Uploaded',
            version: existing.version + 1,
            uploadedAt: new Date().toISOString(),
            ocrExtractedText: generatedOcr
          };
        } else {
          // Create new record
          const doc: DocumentEntry = {
            id: `DOC-${Date.now()}`,
            name: file.name,
            type: file.type,
            status: 'Uploaded',
            version: 1,
            uploadedAt: new Date().toISOString(),
            fileSize: '1.5 MB',
            ocrExtractedText: generatedOcr
          };
          newDocList.push(doc);
        }

        // Add Sys Comment
        const commentsList = [{
          id: `COM-DOC-${Date.now()}`,
          author: 'System',
          text: `Document uploaded: ${file.name} (${file.type}). Status set to Review.`,
          timestamp: new Date().toISOString(),
          stageName: s.stage
        }, ...s.comments];

        return {
          ...s,
          documents: newDocList,
          comments: commentsList,
          updatedDate: new Date().toISOString()
        };
      }
      return s;
    }));

    pushNotification('Document Uploaded', `${file.type} uploaded for ${studentId}. Triggered OCR parsing.`, 'info');
  };

  // 4. Set document states
  const approveDocument = (studentId: string, docId: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          documents: s.documents.map(d => d.id === docId ? { ...d, status: 'Approved' } : d),
          comments: [{
            id: `COM-SYS-${Date.now()}`,
            author: 'System',
            text: `Document approved: ${s.documents.find(d => d.id === docId)?.name}`,
            timestamp: new Date().toISOString(),
            stageName: s.stage
          }, ...s.comments]
        };
      }
      return s;
    }));
    pushNotification('Document Approved', `Document approved for ${studentId}`, 'success');
  };

  const rejectDocument = (studentId: string, docId: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          documents: s.documents.map(d => d.id === docId ? { ...d, status: 'Rejected' } : d),
          comments: [{
            id: `COM-SYS-${Date.now()}`,
            author: 'System',
            text: `Document rejected: ${s.documents.find(d => d.id === docId)?.name}`,
            timestamp: new Date().toISOString(),
            stageName: s.stage
          }, ...s.comments]
        };
      }
      return s;
    }));
    pushNotification('Document Rejected', `Document flagged review-required for ${studentId}`, 'warning');
  };

  // 5. Upload payment proof & Ledger entry
  const addPaymentProof = (studentId: string, amount: number, purpose: any, method: any) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    const newPayment: PaymentEntry = {
      id: `PAY-${Date.now()}`,
      studentId,
      studentName: student.name,
      purpose,
      amount,
      paymentMethod: method,
      status: 'Paid',
      receiptUrl: '#',
      createdDate: new Date().toISOString(),
      updatedDate: new Date().toISOString()
    };

    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          payments: [newPayment, ...(s.payments || [])],
          comments: [{
            id: `COM-PAY-${Date.now()}`,
            author: 'System',
            text: `Recorded payment of LKR ${amount.toLocaleString()} for ${purpose} (${method})`,
            timestamp: new Date().toISOString(),
            stageName: s.stage
          }, ...s.comments]
        };
      }
      return s;
    }));

    pushNotification('Payment Logged', `LKR ${amount.toLocaleString()} payment proof submitted for ${studentId}.`, 'success');
  };

  // 6. Update payment verification status
  const updatePaymentStatus = (paymentId: string, status: PaymentEntry['status']) => {
    setStudents(prev => prev.map(s => {
      const hasPayment = s.payments.some(p => p.id === paymentId);
      if (hasPayment) {
        return {
          ...s,
          payments: s.payments.map(p => p.id === paymentId ? { ...p, status, updatedDate: new Date().toISOString() } : p),
          comments: [{
            id: `COM-SYS-${Date.now()}`,
            author: 'System',
            text: `Payment ID ${paymentId} status updated to: "${status}"`,
            timestamp: new Date().toISOString(),
            stageName: s.stage
          }, ...s.comments]
        };
      }
      return s;
    }));
    pushNotification('Payment Verified', `Payment ${paymentId} status verified: ${status}`, 'success');
  };

  // 7. Click-to-Inquiry from assigned Lead
  const convertLeadToInquiry = (leadId: string, remark: string, author: string) => {
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;

    // 1. Mark lead as Converted
    setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: 'Converted' as const } : l));

    // 2. Generate new Student ID sequentially
    const nextStuNum = students.length > 0 
      ? Math.max(...students.map(s => parseInt(s.id.split('-')[1]) || 500)) + 1 
      : 588;
    const newStudentId = `STU-${nextStuNum}`;

    // 3. Promote to Student in database with Inquiry stage!
    const newStudent: Student = {
      id: newStudentId,
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      dob: '2000-01-01', // default placeholder
      passportNo: 'TBD-' + Math.floor(100000 + Math.random() * 900000),
      gender: 'Male',
      address: 'Address pending follow-up',
      city: 'Pending',
      country: lead.interestedCountry && lead.interestedCountry !== 'Greece' ? lead.interestedCountry : 'Lithuania', // Fallback to user preferred
      university: 'Pending Selection',
      program: 'Pending Selection',
      intake: lead.preferredIntake || 'September 2026',
      ieltsScore: lead.ieltsStatus === 'Academic' ? '6.0' : 'Pending',
      gpa: 'Pending',
      stage: 'Inquiry',
      assignedConsultant: lead.assignedConsultant,
      admissionsOfficer: 'Unassigned',
      lastFollowUp: new Date().toISOString().split('T')[0],
      createdDate: new Date().toISOString(),
      updatedDate: new Date().toISOString(),
      comments: [
        {
          id: `COM-${Date.now()}`,
          author,
          text: remark || 'Converted from social media advertising lead.',
          timestamp: new Date().toISOString(),
          stageName: 'Inquiry'
        },
        ...lead.comments
      ],
      documents: [],
      payments: []
    };

    setStudents(prev => [newStudent, ...prev]);
    setSelectedStudentId(newStudentId);
    pushNotification('Lead Converted', `Successfully converted "${lead.name}" to inquiry (${newStudentId}).`, 'success');
  };

  // Convert custom Student Creation Form submit
  const createStudentFromForm = (studentData: Partial<Student>) => {
    const nextStuNum = students.length > 0 
      ? Math.max(...students.map(s => parseInt(s.id.split('-')[1]) || 500)) + 1 
      : 588;
    const newId = `STU-${nextStuNum}`;

    const newStudent: Student = {
      id: newId,
      name: studentData.name || '',
      phone: studentData.phone || '',
      email: studentData.email || '',
      dob: studentData.dob || '2000-01-01',
      passportNo: studentData.passportNo || '',
      gender: studentData.gender || 'Male',
      address: studentData.address || '',
      city: studentData.city || '',
      country: studentData.country || 'Lithuania',
      university: studentData.university || 'Vilnius Gediminas Technical University',
      program: studentData.program || 'BSc in Transport Logistics',
      intake: studentData.intake || 'September 2026',
      ieltsScore: studentData.ieltsScore || '6.0',
      gpa: studentData.gpa || '3.0',
      stage: studentData.stage || 'Inquiry',
      assignedConsultant: studentData.assignedConsultant || 'kasun senevirathna',
      admissionsOfficer: studentData.admissionsOfficer || 'Tashiya',
      lastFollowUp: new Date().toISOString().split('T')[0],
      createdDate: new Date().toISOString(),
      updatedDate: new Date().toISOString(),
      comments: [{
        id: `COM-${Date.now()}`,
        author: 'System',
        text: 'Initial applicant profile created from registration workspace.',
        timestamp: new Date().toISOString()
      }],
      documents: [
        { id: `DOC-${Date.now()}-1`, name: 'Passport File Pending', type: 'Passport', status: 'Pending', version: 1 },
        { id: `DOC-${Date.now()}-2`, name: 'IELTS Certification Pending', type: 'IELTS Certificate', status: 'Pending', version: 1 }
      ],
      payments: []
    };

    setStudents(prev => [newStudent, ...prev]);
    setSelectedStudentId(newId);
    pushNotification('Applicant Registered', `Successfully added applicant "${newStudent.name}" with ID ${newId}`, 'success');
  };

  // 8. Auto Google Sheets Import Simulator adding live leads
  const addLiveLead = (leadData: Partial<Lead>) => {
    const idNum = leads.length + 901;
    const newLead: Lead = {
      id: `LD-${idNum}`,
      name: leadData.name || 'Sample Facebook Lead',
      phone: leadData.phone || '077 123 4567',
      email: leadData.email || 'facebook.lead@example.com',
      interestedCountry: leadData.interestedCountry || 'Lithuania',
      educationQualification: leadData.educationQualification || 'Advanced Levels',
      preferredIntake: leadData.preferredIntake || 'September 2026',
      ieltsStatus: leadData.ieltsStatus || 'Not Taken',
      assignedConsultant: leadData.assignedConsultant || 'Viraj',
      lastFollowUpDate: new Date().toISOString().split('T')[0],
      status: 'New',
      platform: 'Facebook',
      whichAd: leadData.whichAd || 'Lithuania Standard Intake Campaign',
      createdDate: new Date().toISOString(),
      comments: [
        {
          id: `COM-SYS-${Date.now()}`,
          author: 'System',
          text: 'Lead fetched successfully via Google Sheets FB Ads integration.',
          timestamp: new Date().toISOString()
        }
      ]
    };
    setLeads(prev => [newLead, ...prev]);
    pushNotification('Auto-Lead Imported', `New lead "${newLead.name}" imported and assigned to ${newLead.assignedConsultant}.`, 'success');
  };

  // 9. Add Task management item
  const addNewTask = (taskData: Omit<Task, 'id' | 'createdDate' | 'commentsCount'>) => {
    const nextId = `TSK-${tasks.length + 101}`;
    const newTask: Task = {
      ...taskData,
      id: nextId,
      createdDate: new Date().toISOString(),
      commentsCount: 0
    };
    setTasks(prev => [newTask, ...prev]);
    pushNotification('New Task Created', `Task: "${newTask.title}" assigned to ${newTask.assignedTo}.`, 'info');
  };

  const toggleTaskStatus = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const nextStatus = t.status === 'Pending' ? 'In Progress' : t.status === 'In Progress' ? 'Completed' : 'Pending';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  // 10. Update financial advice calculators
  const updateFinancialAdvice = (studentId: string, adviceText: string, planText: string) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          financialAdvice: {
            tuitionFeeBreakdown: adviceText,
            livingExpensesAnnual: s.financialAdvice?.livingExpensesAnnual || 5500,
            visaCostEstimate: s.financialAdvice?.visaCostEstimate || 120,
            installmentPlan: planText,
            internalComments: s.financialAdvice?.internalComments || 'Updated via Finance workspace.',
            status: 'Approved',
            updatedAt: new Date().toISOString()
          },
          comments: [{
            id: `COM-SYS-${Date.now()}`,
            author: 'System',
            text: 'Financial Advice package revised and approved by finance director.',
            timestamp: new Date().toISOString(),
            stageName: s.stage
          }, ...s.comments]
        };
      }
      return s;
    }));
    pushNotification('Financial Advice Saved', `Financial profile optimized for Student ID ${studentId}.`, 'success');
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <AppContext.Provider value={{
      role, setRole,
      students, setStudents,
      leads, setLeads,
      programs,
      tasks, setTasks,
      notifications, setNotifications,
      selectedStudentId, setSelectedStudentId,
      currentView, setCurrentView,
      theme, setTheme,
      addStudentComment,
      updateStudentStage,
      addStudentDocument,
      approveDocument,
      rejectDocument,
      addPaymentProof,
      updatePaymentStatus,
      convertLeadToInquiry,
      addLiveLead,
      addNewTask,
      toggleTaskStatus,
      updateFinancialAdvice,
      markNotificationRead,
      createStudentFromForm
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside the AppProvider');
  }
  return context;
}
