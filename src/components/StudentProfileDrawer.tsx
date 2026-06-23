import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Calendar, User, Phone, Mail, Award, CheckCircle2, AlertTriangle, Clock, Plus, Upload, Eye, FileText, Check, DollarSign, Download, Landmark, FileCheck } from 'lucide-react';
import { Student } from '../types';

export default function StudentProfileDrawer() {
  const { 
    selectedStudentId, 
    setSelectedStudentId, 
    students, 
    addStudentComment, 
    updateStudentStage, 
    addStudentDocument, 
    approveDocument, 
    rejectDocument,
    addPaymentProof,
    updateFinancialAdvice,
    role
  } = useApp();

  const student = students.find(s => s.id === selectedStudentId);

  const [activeTab, setActiveTab] = useState<'profile' | 'documents' | 'workflow' | 'financial' | 'payments' | 'timeline'>('profile');
  const [newComment, setNewComment] = useState('');
  const [tempStage, setTempStage] = useState<Student['stage'] | ''>('');
  const [stageComment, setStageComment] = useState('');
  
  // Doc upload state
  const [docType, setDocType] = useState<'Passport' | 'IELTS Certificate' | 'Degree Certificate' | 'Bank Statement' | 'SOP' | 'Visa Approval Letter' | 'Other'>('Passport');
  const [docName, setDocName] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  
  // Payment states
  const [payAmount, setPayAmount] = useState('');
  const [payPurpose, setPayPurpose] = useState<'Registration Fee' | 'University Application Fee' | 'Tuition Installment' | 'Visa Service Charge'>('Registration Fee');
  const [payMethod, setPayMethod] = useState<'Online Transfer' | 'Card Payment' | 'HNB Bank Deposit' | 'Bank Draft' | 'Cash'>('Online Transfer');

  // OCR preview helper state
  const [selectedDocPreview, setSelectedDocPreview] = useState<any | null>(null);

  if (!student) return null;

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    addStudentComment(student.id, newComment);
    setNewComment('');
  };

  const handleStageChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempStage) return;
    updateStudentStage(student.id, tempStage as any, stageComment);
    setTempStage('');
    setStageComment('');
  };

  const handleFileUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName) return;
    setIsUploading(true);
    setTimeout(() => {
      addStudentDocument(student.id, {
        name: docName.endsWith('.pdf') ? docName : `${docName}.pdf`,
        type: docType
      });
      setIsUploading(false);
      setDocName('');
    }, 1200);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(payAmount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;
    addPaymentProof(student.id, parsedAmount, payPurpose, payMethod);
    setPayAmount('');
  };

  const stagesList: Student['stage'][] = [
    'Lead Received', 'Inquiry', 'Consultation Completed', 'Documents Pending',
    'Documents Submitted', 'University Applied', 'Offer Letter Received',
    'Tuition Paid', 'Visa Applied', 'Visa Approved', 'Flight Booked', 'Completed'
  ];

  return (
    <div id="student_profile_drawer_container" className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setSelectedStudentId(null)}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-4xl bg-white dark:bg-gray-900 shadow-2xl flex flex-col h-full transform transition-all border-l border-gray-100 dark:border-gray-800">
          
          {/* Header */}
          <div className="px-6 py-5 bg-gradient-to-r from-gray-900 to-slate-800 text-white flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="inline-flex rounded-md bg-sky-400/20 px-2.5 py-1 text-xs font-mono tracking-wider text-sky-300 font-semibold border border-sky-400/30">
                {student.id}
              </span>
              <h2 className="text-xl font-bold tracking-tight text-white">{student.name}</h2>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-xs text-gray-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                Stage: <strong className="text-sky-300">{student.stage}</strong>
              </span>
              <button 
                onClick={() => setSelectedStudentId(null)}
                className="rounded-full p-1 text-gray-300 hover:text-white hover:bg-white/10 transition"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Quick Sub-Info Banner */}
          <div className="bg-sky-50 dark:bg-sky-950/20 py-3 px-6 border-b border-sky-100 dark:border-sky-950/40 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-gray-500 block">Consultant</span>
              <strong className="text-gray-700 dark:text-gray-300">{student.assignedConsultant}</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Admissions Officer</span>
              <strong className="text-gray-700 dark:text-gray-300">{student.admissionsOfficer || 'Unassigned'}</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Planned Course</span>
              <strong className="text-sky-600 dark:text-sky-400 truncate block max-w-xs">{student.program}</strong>
            </div>
            <div>
              <span className="text-gray-500 block">Intake / Country</span>
              <strong className="text-gray-700 dark:text-gray-300">{student.intake} ({student.country})</strong>
            </div>
          </div>

          {/* Tab Selection */}
          <div className="border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 px-6 flex space-x-6 overflow-x-auto">
            {(['profile', 'documents', 'workflow', 'financial', 'payments', 'timeline'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 px-1 text-xs font-semibold tracking-wide border-b-2 hover:text-sky-500 transition capitalize whitespace-nowrap ${
                  activeTab === tab 
                    ? 'border-sky-500 text-sky-600 dark:text-sky-400' 
                    : 'border-transparent text-gray-500'
                }`}
              >
                {tab === 'financial' ? 'Financial Advice' : tab === 'timeline' ? 'Audit Logs' : tab}
              </button>
            ))}
          </div>

          {/* Drawer Body Container - Scrollable */}
          <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50 dark:bg-gray-950/20 space-y-6">
            
            {/* 1. Tab: Profile (Summary / Personal info) */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Basic Info Card */}
                  <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center space-x-2 border-b pb-2">
                      <User className="h-4 w-4 text-sky-500" />
                      <span>Contact & Biodata</span>
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs">Full Name</span><span className="col-span-2 font-medium text-gray-900 dark:text-white">{student.name}</span></div>
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs">Phone</span><span className="col-span-2 font-medium text-gray-900 dark:text-white font-mono">{student.phone}</span></div>
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs">Email</span><span className="col-span-2 font-medium text-gray-900 dark:text-white font-mono break-all">{student.email}</span></div>
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs">Date of Birth</span><span className="col-span-2 text-gray-900 dark:text-white">{student.dob}</span></div>
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs">Gender</span><span className="col-span-2 text-gray-900 dark:text-white">{student.gender}</span></div>
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs">Passport No</span><span className="col-span-2 text-gray-900 dark:text-white font-mono">{student.passportNo}</span></div>
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs font-semibold">Home Address</span><span className="col-span-2 text-gray-800 dark:text-gray-200">{student.address}, {student.city}</span></div>
                    </div>
                  </div>

                  {/* Academic Profile */}
                  <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center space-x-2 border-b pb-2">
                      <Award className="h-4 w-4 text-sky-500" />
                      <span>Academic & Credentials</span>
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs">Undergrad GPA</span><span className="col-span-2 font-medium text-gray-900 dark:text-white font-mono bg-sky-50 dark:bg-sky-950/25 px-2 py-0.5 rounded inline-block w-fit">{student.gpa}</span></div>
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs">IELTS Score</span><span className="col-span-2 font-medium text-gray-900 dark:text-white font-mono bg-emerald-50 dark:bg-emerald-950/25 px-2 py-0.5 rounded inline-block w-fit text-emerald-700 dark:text-emerald-400">{student.ieltsScore}</span></div>
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs">Chosen Country</span><span className="col-span-2 text-gray-900 dark:text-white font-semibold text-sky-500">{student.country}</span></div>
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs">University</span><span className="col-span-2 text-gray-900 dark:text-white font-semibold">{student.university}</span></div>
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs">Core Program</span><span className="col-span-2 text-gray-750 dark:text-gray-250 italic text-xs">{student.program}</span></div>
                      <div className="grid grid-cols-3"><span className="text-gray-500 text-xs">Intake Intake</span><span className="col-span-2 text-gray-900 dark:text-white font-mono">{student.intake}</span></div>
                    </div>
                  </div>
                </div>

                {/* Internal Interactive Notes & Quick Comments */}
                <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center space-x-2">
                    <FileText className="h-4 w-4 text-sky-500" />
                    <span>Communication Notes Log ({student.comments.length})</span>
                  </h3>
                  
                  {/* Write comment */}
                  <form onSubmit={handleAddComment} className="flex space-x-2">
                    <input
                      type="text"
                      className="flex-1 min-w-0 rounded-lg text-xs border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-sky-500"
                      placeholder="Add an internal comment for follow-ups (e.g. 'Student answered call, promised to provide transcripts by Friday')"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-600 focus:outline-none transition shrink-0"
                    >
                      Comment
                    </button>
                  </form>

                  {/* Comment Timeline */}
                  <div className="space-y-3 mt-4 max-h-60 overflow-y-auto pr-1">
                    {student.comments.length === 0 ? (
                      <p className="text-xs text-gray-400 italic text-center py-4">No comments registered yet.</p>
                    ) : (
                      student.comments.map((comment) => (
                        <div key={comment.id} className="text-xs rounded-lg bg-gray-50 dark:bg-gray-900 p-3 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-gray-700 dark:text-gray-300">{comment.author}</span>
                            <span className="text-gray-450 text-[10px] text-gray-500 font-mono">
                              {new Date(comment.timestamp).toLocaleDateString()} {new Date(comment.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-gray-800 dark:text-gray-200">{comment.text}</p>
                          {comment.stageName && (
                            <span className="inline-block text-[10px] bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-400 px-1.5 py-0.2 rounded font-mono font-semibold">
                              Stage: {comment.stageName}
                            </span>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* 2. Tab: Document Management & Simulated OCR */}
            {activeTab === 'documents' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* File Upload Simulator Panel */}
                  <div className="md:col-span-1 bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4 h-fit">
                    <h4 className="text-xs font-bold uppercase text-gray-900 dark:text-white tracking-wider pb-2 border-b flex items-center space-x-1.5">
                      <Upload className="h-4 w-4 text-sky-500" />
                      <span>Upload Document</span>
                    </h4>
                    
                    <form onSubmit={handleFileUpload} className="space-y-4">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Dossier Category</label>
                        <select
                          className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1.5 text-gray-900 dark:text-white focus:outline-none"
                          value={docType}
                          onChange={(e: any) => setDocType(e.target.value)}
                        >
                          <option value="Passport">Passport Details</option>
                          <option value="IELTS Certificate">IELTS Certificate</option>
                          <option value="Degree Certificate">Degree Certificates</option>
                          <option value="Bank Statement">Bank Statments (Sponsor)</option>
                          <option value="SOP">Statement of Purpose (SOP)</option>
                          <option value="Visa Approval Letter">Visa Grant documentation</option>
                          <option value="Other">Miscellaneous Attachments</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs text-gray-500 mb-1">File Name</label>
                        <input
                          type="text"
                          className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 py-1.5 text-gray-900 dark:text-white focus:outline-none"
                          placeholder="e.g. Passport_Scan_Pasan"
                          required
                          value={docName}
                          onChange={(e) => setDocName(e.target.value)}
                        />
                      </div>

                      <div className="border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-lg p-4 text-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-905 transition">
                        <Upload className="h-8 w-8 text-sky-500 mx-auto mb-2" />
                        <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Drag & Drop File Here</span>
                        <p className="text-[10px] text-gray-400 mt-0.5">Supports PDF, JPG up to 10MB</p>
                      </div>

                      <button
                        type="submit"
                        disabled={isUploading || !docName}
                        className={`w-full text-xs py-2 text-white font-bold rounded shadow transition flex items-center justify-center space-x-1.5 ${
                          isUploading ? 'bg-gray-400 cursor-not-allowed' : 'bg-sky-500 hover:bg-sky-600'
                        }`}
                      >
                        {isUploading ? (
                          <>
                            <div className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white/50 border-t-white" />
                            <span>Uploading and Scanning...</span>
                          </>
                        ) : (
                          <>
                            <Upload className="h-3.5 w-3.5" />
                            <span>Upload & Auto-OCR Scan</span>
                          </>
                        )}
                      </button>
                    </form>
                  </div>

                  {/* Documents List & Approvals */}
                  <div className="md:col-span-2 bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
                    <h4 className="text-xs font-bold uppercase text-gray-900 dark:text-white tracking-wider pb-2 border-b">
                      Certified Credentials & Checklist
                    </h4>

                    {/* Quick status progress */}
                    <div className="grid grid-cols-4 gap-2 text-center">
                      <div className="bg-sky-50 dark:bg-sky-950/20 p-2.5 rounded">
                        <span className="text-[10px] text-gray-400 block uppercase">Total Requested</span>
                        <span className="text-sm font-bold text-gray-800 dark:text-gray-200">6 Items</span>
                      </div>
                      <div className="bg-emerald-50 dark:bg-emerald-950/20 p-2.5 rounded">
                        <span className="text-[10px] text-gray-400 block uppercase">Approved</span>
                        <span className="text-sm font-bold text-emerald-600">
                          {student.documents.filter(d => d.status === 'Approved').length}
                        </span>
                      </div>
                      <div className="bg-amber-50 dark:bg-amber-950/20 p-2.5 rounded">
                        <span className="text-[10px] text-gray-400 block uppercase">Under Review</span>
                        <span className="text-sm font-bold text-amber-600">
                          {student.documents.filter(d => d.status === 'Uploaded').length}
                        </span>
                      </div>
                      <div className="bg-rose-50 dark:bg-rose-950/20 p-2.5 rounded">
                        <span className="text-[10px] text-gray-400 block uppercase">Pending Raw</span>
                        <span className="text-sm font-bold text-rose-500">
                          {student.documents.filter(d => d.status === 'Pending').length}
                        </span>
                      </div>
                    </div>

                    <div className="divide-y divide-gray-150 dark:divide-gray-850 space-y-3 mt-4">
                      {student.documents.length === 0 ? (
                        <div className="p-4 text-center text-xs text-gray-400 italic">No files registered on student roster yet. Utilize the upload portal.</div>
                      ) : (
                        student.documents.map((doc) => (
                          <div key={doc.id} className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                            <div className="flex items-start space-x-3">
                              <div className="p-2 bg-gray-100 dark:bg-gray-900 rounded select-none shrink-0">
                                <FileText className="h-5 w-5 text-gray-500" />
                              </div>
                              <div>
                                <h5 className="font-bold text-gray-900 dark:text-white truncate max-w-[200px] sm:max-w-xs">{doc.name}</h5>
                                <div className="flex items-center space-x-2 text-[10px] text-gray-500 mt-0.5">
                                  <span className="font-mono bg-gray-100 dark:bg-gray-900 px-1 rounded">{doc.type}</span>
                                  <span>v{doc.version}</span>
                                  {doc.uploadedAt && <span>Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}</span>}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center space-x-2 self-end sm:self-center">
                              {/* Document status ribbon */}
                              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${
                                doc.status === 'Approved' ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300' :
                                doc.status === 'Rejected' ? 'bg-rose-100 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300' :
                                doc.status === 'Uploaded' ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300' :
                                'bg-gray-100 dark:bg-gray-800 text-gray-500'
                              }`}>
                                {doc.status}
                              </span>

                              {/* Interactive Actions */}
                              {doc.status !== 'Pending' && (
                                <button
                                  onClick={() => setSelectedDocPreview(doc)}
                                  className="p-1 hover:bg-gray-100 dark:hover:bg-gray-900 rounded text-gray-500 hover:text-sky-500 transition"
                                  title="Analyze & Preview OCR Scan"
                                >
                                  <Eye className="h-4 w-4" />
                                </button>
                              )}

                              {doc.status === 'Uploaded' && (role === 'Super Admin' || role === 'Admissions Officer') && (
                                <>
                                  <button
                                    onClick={() => approveDocument(student.id, doc.id)}
                                    className="p-1 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded text-gray-500 hover:text-emerald-500 transition"
                                    title="Approve File Dossier"
                                  >
                                    <Check className="h-4 w-4" />
                                  </button>
                                  <button
                                    onClick={() => rejectDocument(student.id, doc.id)}
                                    className="p-1 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded text-gray-400 hover:text-rose-500 transition"
                                    title="Flag and Reject"
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                {/* Simulated OCR Scanner Preview Modality inside the View */}
                {selectedDocPreview && (
                  <div className="bg-slate-900 text-slate-100 p-5 rounded-xl space-y-4 shadow-inner">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <div className="flex items-center space-x-2">
                        <FileCheck className="h-5 w-5 text-sky-400" />
                        <span className="text-xs font-bold text-sky-400 uppercase tracking-widest font-mono">Digital OCR Document Extractor</span>
                      </div>
                      <button 
                        onClick={() => setSelectedDocPreview(null)}
                        className="text-slate-400 hover:text-white text-xs bg-slate-800 px-2 py-0.5 rounded"
                      >
                        Close Preview
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                      <div>
                        <span className="text-slate-500 block">Identified File:</span>
                        <strong className="text-white">{selectedDocPreview.name}</strong>
                        
                        <span className="text-slate-500 block mt-2">Dossier Category:</span>
                        <strong className="text-white">{selectedDocPreview.type}</strong>
                        
                        <span className="text-slate-500 block mt-2">OCR Scan Time:</span>
                        <span>{new Date().toLocaleString()}</span>

                        {selectedDocPreview.type === 'Passport' && (
                          <div className="mt-4 p-3 bg-slate-950 rounded border border-slate-800 text-slate-350 space-y-1.5">
                            <span className="text-amber-400 text-[10px] block font-bold uppercase">Estimated Visa Criteria match:</span>
                            <p>Passport matched Student birthdate: <strong className="text-emerald-400">PASSED</strong></p>
                            <p>Passport Expiration Check (Validity &gt; 6mo): <strong className="text-emerald-400">PASSED (Expires {selectedDocPreview.expiryDate || '2032'})</strong></p>
                          </div>
                        )}
                      </div>

                      <div className="bg-slate-950 p-4 rounded border border-slate-800">
                        <span className="text-[10px] text-sky-400 block tracking-wider uppercase font-bold mb-2">RAW PARSED STRING EXTRACTED:</span>
                        <p className="text-[11px] leading-relaxed select-all text-emerald-405 italic text-emerald-400">
                          {selectedDocPreview.ocrExtractedText || 'No custom raw strings cached in OCR library. Verified by standard digital certificate fingerprint.'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. Tab: Kanban workflow stages promoter */}
            {activeTab === 'workflow' && (
              <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                    Promote Applicant Workflow Stage
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Modifying the applicant stage generates permanent audit trails and alerts corresponding departments.
                  </p>
                </div>

                {/* Progress stage path map */}
                <div className="flex items-center overflow-x-auto pb-4 space-x-1.5">
                  {stagesList.map((stg, i) => {
                    const isPassed = stagesList.indexOf(student.stage) >= i;
                    const isCurrent = student.stage === stg;
                    return (
                      <div 
                        key={stg} 
                        className={`text-[10px] px-3 py-1.5 rounded-full font-semibold border flex-none flex items-center space-x-1 ${
                          isCurrent ? 'bg-sky-500 text-white border-sky-600' :
                          isPassed ? 'bg-sky-50 dark:bg-sky-950/20 text-sky-700 dark:text-sky-300 border-sky-200' :
                          'bg-gray-50 dark:bg-gray-900 text-gray-400 border-gray-200 dark:border-gray-800'
                        }`}
                      >
                        {isPassed && !isCurrent && <CheckCircle2 className="h-3 w-3 inline" />}
                        <span className="truncate max-w-[80px]">{stg}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t pt-5">
                  <form onSubmit={handleStageChange} className="space-y-4 max-w-lg">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Target Stage Action</label>
                      <select
                        className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white focus:outline-none"
                        value={tempStage}
                        onChange={(e: any) => setTempStage(e.target.value)}
                        required
                      >
                        <option value="">-- Choose New Stage --</option>
                        {stagesList.map(stg => (
                          <option key={stg} value={stg} disabled={stg === student.stage}>
                            {stg === student.stage ? `${stg} (Current)` : `Promote to: ${stg}`}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Stage Log Comments / Mandatory Actions</label>
                      <textarea
                        className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white focus:outline-none"
                        rows={3}
                        placeholder="State any requirements metadata (e.g. 'Advanced to tuition paid stage. Verified LKR receipt with HNB core bank statement batch.')"
                        value={stageComment}
                        onChange={(e) => setStageComment(e.target.value)}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!tempStage}
                      className={`text-xs px-4 py-2 text-white font-bold rounded shadow transition ${
                        !tempStage ? 'bg-gray-300 cursor-not-allowed' : 'bg-sky-500 hover:bg-sky-600'
                      }`}
                    >
                      Apply Stage Promotion
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* 4. Tab: Financial Advice planner */}
            {activeTab === 'financial' && (
              <div className="space-y-6">
                <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
                  <div className="flex items-center justify-between border-b pb-3">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center space-x-2">
                      <Landmark className="h-5 w-5 text-sky-500" />
                      <span>Sponsor Details & Financial Suitability Planner</span>
                    </h3>
                    <span className="text-[10px] px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-mono font-bold rounded">
                      STATUS: {student.financialAdvice?.status || 'NOT CREATED'}
                    </span>
                  </div>

                  <form onSubmit={(e) => {
                    e.preventDefault();
                    // Custom update
                    const breakdown = (e.currentTarget.elements.namedItem('breakdown') as HTMLTextAreaElement).value;
                    const insts = (e.currentTarget.elements.namedItem('installments') as HTMLTextAreaElement).value;
                    updateFinancialAdvice(student.id, breakdown, insts);
                  }} className="space-y-4">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Tuition Fees & Embassy Estimates</label>
                        <textarea
                          name="breakdown"
                          className="w-full text-xs font-mono rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white focus:outline-none"
                          rows={10}
                          defaultValue={student.financialAdvice?.tuitionFeeBreakdown || `Tuition Fee: €2,800/year\nRegistration fee: LKR 35,000\nSponsor documentation check: LKR 10,000`}
                          placeholder="Tuition breakdown logs"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Proposed Installment/Sponsorship Structure</label>
                        <textarea
                          name="installments"
                          className="w-full text-xs font-mono rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white focus:outline-none"
                          rows={10}
                          defaultValue={student.financialAdvice?.installmentPlan || `Installment 1: €1,400 (Deposit)\nInstallment 2: €1,400\n\nMain Sponsor: Father\nLiquid Funds: LKR 5.0 Million`}
                          placeholder="Installment payment blueprint"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-900 p-3 rounded-lg text-xs gap-3">
                      <div className="text-gray-500 italic">
                        Plannings are calibrated in standard Euros (€) and Swiss/Swedish SEK rates automatically.
                      </div>
                      <button
                        type="submit"
                        className="bg-sky-500 hover:bg-sky-600 text-white font-bold px-4 py-2 rounded text-xs transition shrink-0"
                      >
                        Recalibrate & Approve
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* 5. Tab: Payments & Ledger Records */}
            {activeTab === 'payments' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Ledger Form */}
                  <div className="md:col-span-1 bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4 h-fit">
                    <h4 className="text-xs font-bold uppercase text-gray-900 dark:text-white tracking-wider pb-2 border-b flex items-center space-x-1">
                      <DollarSign className="h-4 w-4 text-emerald-500" />
                      <span>Record Payment Proof</span>
                    </h4>

                    <form onSubmit={handlePaymentSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Billing Amount (LKR)</label>
                        <input
                          type="number"
                          className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 py-1.5 text-gray-900 dark:text-white focus:outline-none font-mono"
                          placeholder="e.g. 35000"
                          value={payAmount}
                          onChange={(e) => setPayAmount(e.target.value)}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Payment Category</label>
                        <select
                          className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1.5 text-gray-900 dark:text-white focus:outline-none"
                          value={payPurpose}
                          onChange={(e: any) => setPayPurpose(e.target.value)}
                        >
                          <option value="Registration Fee">Registration Fee</option>
                          <option value="University Application Fee">University Application Fee</option>
                          <option value="Tuition Installment">Tuition Installment</option>
                          <option value="Visa Service Charge">Visa Service Charge</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Tx Method</label>
                        <select
                          className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1.5 text-gray-900 dark:text-white focus:outline-none font-mono"
                          value={payMethod}
                          onChange={(e: any) => setPayMethod(e.target.value)}
                        >
                          <option value="Online Transfer">Online Core Transfer</option>
                          <option value="Card Payment">Debit/Credit Card</option>
                          <option value="HNB Bank Deposit">HNB Cash Deposit Slip</option>
                          <option value="Bank Draft">Bank Draft</option>
                          <option value="Cash">Physical Cash Counter</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        disabled={!payAmount}
                        className="w-full text-xs py-2 bg-emerald-500 text-white font-bold rounded shadow hover:bg-emerald-600 transition flex items-center justify-center space-x-1"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Log Billing Proof</span>
                      </button>
                    </form>
                  </div>

                  {/* Payment Logs */}
                  <div className="md:col-span-2 bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
                    <h4 className="text-xs font-bold uppercase text-gray-900 dark:text-white tracking-wider pb-2 border-b">
                      Billing history ledger
                    </h4>

                    <div className="space-y-3">
                      {(!student.payments || student.payments.length === 0) ? (
                        <p className="text-xs text-gray-400 italic text-center py-6">No previous invoices or payments recorded for Student ID.</p>
                      ) : (
                        student.payments.map((pay) => (
                          <div key={pay.id} className="text-xs border rounded-lg p-3 space-y-3 dark:border-gray-750">
                            <div className="flex justify-between items-start gap-1">
                              <div>
                                <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-2 py-0.5 rounded font-mono font-bold">
                                  {pay.id}
                                </span>
                                <h5 className="font-bold text-gray-900 dark:text-white mt-1">{pay.purpose}</h5>
                                <p className="text-[10px] text-gray-500 font-mono mt-0.5">{pay.paymentMethod}</p>
                              </div>
                              <div className="text-right">
                                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                                  LKR {pay.amount.toLocaleString()}
                                </span>
                                <span className={`block mt-1 text-[10px] font-bold text-center rounded py-0.5 px-2 ${
                                  pay.status === 'Paid' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' : 'bg-amber-100 text-amber-850 dark:bg-amber-950'
                                }`}>
                                  {pay.status}
                                </span>
                              </div>
                            </div>
                            
                            <div className="bg-gray-50 dark:bg-gray-900 p-2 rounded flex items-center justify-between text-[10px] border-t dark:border-gray-800">
                              <span className="text-gray-400 font-mono">Logged: {new Date(pay.createdDate).toLocaleDateString()}</span>
                              <div className="flex space-x-2">
                                <button
                                  className="text-sky-500 font-bold hover:underline flex items-center space-x-0.5"
                                  onClick={() => alert(`Simulated Download Invoice for ${pay.id}\nApplicant: ${student.name}\nAmount: LKR ${pay.amount.toLocaleString()}`)}
                                >
                                  <Download className="h-3 w-3" />
                                  <span>Receipt</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 6. Tab: Audit timeline history */}
            {activeTab === 'timeline' && (
              <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                  Roster Activity Audit Trails
                </h3>
                
                <div className="relative border-l border-gray-200 dark:border-gray-700 ml-3 pl-4 space-y-5 py-2">
                  <div className="relative text-xs">
                    <span className="absolute -left-6 bg-sky-500 h-3 w-3 rounded-full border border-white" />
                    <strong className="text-gray-900 dark:text-white">Profile Created</strong>
                    <p className="text-gray-500 mt-0.5">Dossier generated using core registration module.</p>
                    <span className="font-mono text-[9px] text-gray-400 block mt-0.5">
                      {new Date(student.createdDate).toLocaleDateString()} @ {new Date(student.createdDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  {student.comments.map((comment) => (
                    <div key={comment.id} className="relative text-xs">
                      <span className="absolute -left-6 bg-slate-400 h-3 w-3 rounded-full border border-white" />
                      <strong className="text-gray-900 dark:text-white">{comment.author} Action</strong>
                      <p className="text-gray-600 dark:text-gray-300 mt-0.5">{comment.text}</p>
                      <span className="font-mono text-[9px] text-gray-400 block mt-0.5">
                        {new Date(comment.timestamp).toLocaleDateString()} @ {new Date(comment.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
