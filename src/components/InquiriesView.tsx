import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, MapPin, Eye, Calendar, Clock, MessageSquare, Clipboard, UserCheck, PhoneCall } from 'lucide-react';

export default function InquiriesView() {
  const { 
    students, 
    setSelectedStudentId, 
    updateStudentStage 
  } = useApp();

  const [inquirySearch, setInquirySearch] = useState('');

  // Converted Leads/Inquiries are listed as students with stage "Inquiry" or "Consultation Completed"
  const inquiries = students.filter(s => s.stage === 'Inquiry' || s.stage === 'Consultation Completed');

  const filteredInquiries = inquiries.filter(i => {
    const query = inquirySearch.toLowerCase().trim();
    if (!query) return true;
    return (
      i.name.toLowerCase().includes(query) ||
      i.id.toLowerCase().includes(query) ||
      i.phone.includes(query) ||
      i.country.toLowerCase().includes(query)
    );
  });

  const handleConsultationDone = (id: string) => {
    const feedback = prompt('Provide brief consultation feedback (e.g. "Confirmed sponsor holds LKR 5M in commercial Bank FD. Academic papers ready. Advance to consultation done."):');
    if (feedback !== null) {
      updateStudentStage(id, 'Consultation Completed', feedback || 'Initial face-to-face academic advice session completed.');
    }
  };

  const handlePromoteToApplicant = (id: string) => {
    if (confirm(`Authorize promotion of student ID ${id} to active application? This initiates document check workflows.`)) {
      updateStudentStage(id, 'Documents Pending', 'Consultation finalized. Academic checklist initialized for admissions.');
    }
  };

  return (
    <div className="space-y-6 font-sans text-xs font-semibold">
      
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold tracking-tight text-gray-901 dark:text-white flex items-center space-x-1.5 font-sans">
          <PhoneCall className="h-6 w-6 text-sky-505 text-sky-500" />
          <span>Prospect Inquiry Conversions Ledger</span>
        </h1>
        <p className="text-xs text-gray-400 mt-0.5">
          Prospects converted from Facebook lead pipelines. Conduct telephone assessments, plan choice countries, and promote to active registrars.
        </p>
      </div>

      {/* Inquiry list layout mimicking Page 7 */}
      <div className="space-y-4">
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search inquiries by Name, Student ID, Preferred Country or Telephone..."
            className="w-full text-xs rounded-xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-800 pl-10 pr-4 py-2.5 text-gray-900 dark:text-white focus:outline-none"
            value={inquirySearch}
            onChange={(e) => setInquirySearch(e.target.value)}
          />
        </div>

        {/* List Table wrapper */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 dark:bg-gray-900 text-[10px] text-gray-500 uppercase tracking-widest font-mono border-b">
                <tr>
                  <th className="py-4.5 px-6">Prospect Student ID</th>
                  <th className="py-2.5 px-3">Candidate Full Name</th>
                  <th className="py-2.5 px-3">Phone Line</th>
                  <th className="py-2.5 px-3">Expected Country</th>
                  <th className="py-2.5 px-3">Call Notes (Last follow-up)</th>
                  <th className="py-2.5 px-3">Lead Creator Status</th>
                  <th className="py-2.5 px-6 text-right">Workflow transition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-105 dark:divide-gray-850 divide-y font-semibold text-gray-905 dark:text-gray-100 text-gray-900">
                {filteredInquiries.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-xs text-gray-400 italic">
                      No active prospects currently residing in Inquiry stage.
                    </td>
                  </tr>
                ) : (
                  filteredInquiries.map((inq) => {
                    const lastComment = inq.comments[0]?.text || 'No telephone dialogue recorded yet.';
                    return (
                      <tr key={inq.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-950/40">
                        
                        {/* ID */}
                        <td className="py-4 px-6 font-mono font-bold text-sky-505 text-sky-500">{inq.id}</td>

                        {/* Name */}
                        <td className="py-4 px-3 font-bold truncate max-w-[150px]">{inq.name}</td>

                        {/* Phone */}
                        <td className="py-4 px-3 font-mono text-gray-600 dark:text-gray-300">{inq.phone}</td>

                        {/* Country */}
                        <td className="py-4 px-3 font-bold text-sky-600 dark:text-sky-400">{inq.country}</td>

                        {/* Dialogue notes */}
                        <td className="py-4 px-3 max-w-xs truncate" title={lastComment}>
                          <span className="text-gray-800 dark:text-gray-200 block truncate">{lastComment}</span>
                          <span className="text-[10px] text-gray-400 font-mono">Logger: {inq.comments[0]?.author || 'System'}</span>
                        </td>

                        {/* Status stage */}
                        <td className="py-4 px-3">
                          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-amber-100 text-amber-800 capitalize dark:bg-amber-950/40">
                            {inq.stage}
                          </span>
                        </td>

                        {/* Escalations */}
                        <td className="py-2.5 px-6 text-right">
                          <div className="flex items-center justify-end space-x-1.5">
                            <button
                              onClick={() => setSelectedStudentId(inq.id)}
                              className="bg-gray-100 hover:bg-sky-500 hover:text-white dark:bg-slate-800 text-slate-800 p-1 rounded transition text-[10px] px-2"
                              title="Inspect full comments drawer"
                            >
                              Details
                            </button>
                            
                            {inq.stage === 'Inquiry' && (
                              <button
                                onClick={() => handleConsultationDone(inq.id)}
                                className="bg-cyan-50 dark:bg-cyan-950/40 text-cyan-800 hover:bg-cyan-500 hover:text-white border border-cyan-400/20 px-2 py-1 rounded text-[10px] font-bold"
                              >
                                Log Consultation
                              </button>
                            )}

                            {inq.stage === 'Consultation Completed' && (
                              <button
                                onClick={() => handlePromoteToApplicant(inq.id)}
                                className="bg-emerald-505 bg-emerald-500 text-white hover:bg-emerald-600 px-2 py-1 rounded text-[10px] font-bold transition shadow"
                              >
                                Start Visa Dossier
                              </button>
                            )}

                          </div>
                        </td>

                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
