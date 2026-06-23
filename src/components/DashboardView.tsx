import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, Briefcase, Calendar, DollarSign, TrendingUp, Sparkles, CheckCircle2, 
  Clock, AlertCircle, RefreshCw, BarChart3, UserCheck, PhoneCall, Plus 
} from 'lucide-react';

export default function DashboardView() {
  const { 
    students, 
    leads, 
    tasks, 
    role, 
    addLiveLead, 
    setSelectedStudentId 
  } = useApp();

  const [simFullName, setSimFullName] = useState('');
  const [simCountry, setSimCountry] = useState('Lithuania');

  // Math Metrics & Computations
  const totalStudents = students.length;
  const ongoingApps = students.filter(s => s.stage !== 'Completed' && s.stage !== 'Lead Received').length;
  const prospectiveInquiries = students.filter(s => s.stage === 'Inquiry' || s.stage === 'Consultation Completed').length;
  const visaApprovals = students.filter(s => s.stage === 'Visa Approved' || s.stage === 'Completed' || s.stage === 'Flight Booked').length;
  const rejectedApps = students.filter(s => s.stage === 'Documents Pending' && s.documents.some(d => d.status === 'Rejected')).length;
  
  // Financial Advice Sums
  const monthlyIncome = students
    .flatMap(s => s.payments)
    .filter(p => p.status === 'Paid' && p.purpose !== 'Refund')
    .reduce((sum, p) => sum + p.amount, 0);

  const monthlyRefunds = students
    .flatMap(s => s.payments)
    .filter(p => p.status === 'Refunded' || p.purpose === 'Refund')
    .reduce((sum, p) => sum + p.amount, 0);

  const pendingPaymentsCount = students
    .flatMap(s => s.payments)
    .filter(p => p.status === 'Pending').length;

  const totalLeadsCount = leads.length;
  const convertedLeads = leads.filter(l => l.status === 'Converted').length;
  const conversionRate = totalLeadsCount > 0 ? Math.round((convertedLeads / totalLeadsCount) * 100) : 42;

  // Simulate automatic Google Sheets API lead import
  const handleSimulateLeadImport = (e: React.FormEvent) => {
    e.preventDefault();
    const mockNames = [
      'Gayan Gunawardene', 'Sanduni Perera', 'Kasun Bandara', 'Nimal Jayasinghe', 
      'Praneeth Hewage', 'Shanika Madushani', 'Ishara Mendis', 'Suresh Rathnayake'
    ];
    const chosenName = simFullName.trim() || mockNames[Math.floor(Math.random() * mockNames.length)];
    const countries = ['Lithuania', 'Sweden', 'Australia', 'Canada', 'United Kingdom'];
    const chosenCountry = simCountry || countries[Math.floor(Math.random() * countries.length)];
    const qualifications = ['Bachelor of IT', 'High School (A/L) 3 Passes', 'Diploma in Engineering', 'BCom Accountancy'];
    
    addLiveLead({
      name: chosenName,
      phone: '07' + Math.floor(10000000 + Math.random() * 90000000),
      email: `${chosenName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
      interestedCountry: chosenCountry,
      educationQualification: qualifications[Math.floor(Math.random() * qualifications.length)],
      preferredIntake: 'September 2026',
      ieltsStatus: 'Academic',
      assignedConsultant: Math.random() > 0.5 ? 'Viraj' : 'kasun senevirathna',
      whichAd: `${chosenCountry} Core Study Ad Campaign V4`,
      status: 'New'
    });
    setSimFullName('');
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-gray-900 via-slate-800 to-sky-950 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 transform translate-x-12 -translate-y-12">
          <Sparkles className="h-64 w-64 text-sky-400" />
        </div>
        <div className="space-y-1 relative z-10">
          <span className="text-[10px] uppercase tracking-wider text-sky-300 font-bold font-mono">
            AHASA Client Relational Portal / Active Role: {role}
          </span>
          <h1 className="text-2xl font-bold tracking-tight">Redesigned CRM & ERP System</h1>
          <p className="text-xs text-gray-300 max-w-xl">
            Welcome to the AHASA next-generation workspace. Integrated with automatic Facebook Ad sheets, live student timelines, and multi-user workflow checklists.
          </p>
        </div>

        {/* Lead Import Simulator Block directly on dashboard */}
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 space-y-3 relative z-10 shrink-0">
          <div className="flex items-center space-x-1">
            <RefreshCw className="h-3.5 w-3.5 text-sky-300 animate-spin-slow" />
            <span className="text-xs font-bold text-sky-300">Google Sheets Facebook Ad Simulator</span>
          </div>
          <form onSubmit={handleSimulateLeadImport} className="grid grid-cols-2 gap-2 text-xs">
            <input
              type="text"
              placeholder="e.g. Kasun Bandara"
              className="rounded bg-white/20 border border-white/10 px-2 py-1 text-white placeholder-white/55 text-xs focus:ring-1 focus:ring-sky-300 focus:outline-none"
              value={simFullName}
              onChange={(e) => setSimFullName(e.target.value)}
            />
            <select
              className="rounded bg-white/20 border border-white/10 px-1.5 py-1 text-white text-xs focus:outline-none"
              value={simCountry}
              onChange={(e) => setSimCountry(e.target.value)}
            >
              <option value="Lithuania" className="text-gray-950">Lithuania</option>
              <option value="Sweden" className="text-gray-950">Sweden</option>
              <option value="Australia" className="text-gray-950">Australia</option>
              <option value="Canada" className="text-gray-950">Canada</option>
            </select>
            <button
              type="submit"
              className="col-span-2 flex items-center justify-center space-x-1 bg-sky-500 hover:bg-sky-400 text-white font-bold p-1 rounded transition text-[11px]"
            >
              <Plus className="h-3 w-3" />
              <span>Simulate Sheets Ad Import</span>
            </button>
          </form>
        </div>
      </div>

      {/* SECTION 1: SUPER ADMIN GLOBAL METRICS GRAPHICS */}
      {role === 'Super Admin' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* KPI 1 */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 flex items-start justify-between">
              <div>
                <span className="text-[10px] text-gray-500 block font-bold uppercase tracking-wide">Ongoing Apps</span>
                <span className="text-2xl font-black font-mono text-gray-900 dark:text-white mt-1 block">
                  {ongoingApps}
                </span>
                <span className="text-[10px] text-emerald-500 flex items-center mt-1 font-semibold">
                  <TrendingUp className="h-3 w-3 mr-0.5 inline" /> +12% this cycle
                </span>
              </div>
              <div className="p-2 bg-sky-50 dark:bg-sky-950/30 rounded-xl">
                <Briefcase className="h-5 w-5 text-sky-500" />
              </div>
            </div>

            {/* KPI 2 */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 flex items-start justify-between">
              <div>
                <span className="text-[10px] text-gray-500 block font-bold uppercase tracking-wide">ProsInquiries</span>
                <span className="text-2xl font-black font-mono text-gray-900 dark:text-white mt-1 block">
                  {prospectiveInquiries}
                </span>
                <span className="text-[10px] text-emerald-500 flex items-center mt-1 font-semibold">
                  <TrendingUp className="h-3 w-3 mr-0.5 inline" /> +8% converted
                </span>
              </div>
              <div className="p-2 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl">
                <Users className="h-5 w-5 text-indigo-500" />
              </div>
            </div>

            {/* KPI 3 */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 flex items-start justify-between">
              <div>
                <span className="text-[10px] text-gray-500 block font-bold uppercase tracking-wide">Total Registr</span>
                <span className="text-2xl font-black font-mono text-gray-900 dark:text-white mt-1 block">
                  {totalStudents}
                </span>
                <span className="text-[10px] text-sky-500 flex items-center mt-1 font-semibold">
                  New student database roster
                </span>
              </div>
              <div className="p-2 bg-amber-50 dark:bg-amber-950/30 rounded-xl">
                <UserCheck className="h-5 w-5 text-amber-500" />
              </div>
            </div>

            {/* KPI 4 */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 flex items-start justify-between">
              <div>
                <span className="text-[10px] text-gray-500 block font-bold uppercase tracking-wide">Monthly Income</span>
                <span className="text-lg font-black font-mono text-emerald-600 dark:text-emerald-400 mt-1 block truncate">
                  LKR {monthlyIncome.toLocaleString()}
                </span>
                <span className="text-[10px] text-emerald-500 font-semibold block mt-1">
                  Verified ledger
                </span>
              </div>
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl">
                <DollarSign className="h-5 w-5 text-emerald-500" />
              </div>
            </div>

            {/* KPI 5 */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 flex items-start justify-between">
              <div>
                <span className="text-[10px] text-gray-500 block font-bold uppercase tracking-wide">Monthly Refund</span>
                <span className="text-lg font-black font-mono text-amber-600 dark:text-amber-400 mt-1 block truncate">
                  LKR {monthlyRefunds.toLocaleString()}
                </span>
                <span className="text-[10px] text-gray-400 block mt-1">
                  Returned / On Hold
                </span>
              </div>
              <div className="p-2 bg-rose-50 dark:bg-rose-950/30 rounded-xl">
                <RefreshCw className="h-5 w-5 text-rose-500" />
              </div>
            </div>

          </div>

          {/* Expanded Metrics secondary line */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-850 flex items-center justify-between text-xs col-span-1">
              <span className="text-gray-500">Pending Billing:</span>
              <strong className="text-amber-600 font-mono font-bold bg-amber-50 px-2 py-0.5 rounded">{pendingPaymentsCount} files</strong>
            </div>
            <div className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-850 flex items-center justify-between text-xs col-span-1">
              <span className="text-gray-500">Visa Approvals:</span>
              <strong className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-mono font-bold">{visaApprovals}</strong>
            </div>
            <div className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-850 flex items-center justify-between text-xs col-span-1">
              <span className="text-gray-500">Rejected Dossiers:</span>
              <strong className="text-rose-500 bg-rose-50 px-2 py-0.5 rounded font-mono">{rejectedApps}</strong>
            </div>
            <div className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-850 flex items-center justify-between text-xs col-span-1">
              <span className="text-gray-500">Daily Leads:</span>
              <strong className="text-sky-600 font-mono font-bold bg-sky-50 px-2 py-0.5 rounded">{leads.length}</strong>
            </div>
            <div className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-850 flex items-center justify-between text-xs col-span-1">
              <span className="text-gray-500">Conversion Rate:</span>
              <strong className="text-indigo-600 font-mono font-bold bg-indigo-50 px-2 py-0.5 rounded">{conversionRate}%</strong>
            </div>
          </div>

          {/* Graphics layout: Income Trend SVG + Leads Campaign conversion funnel */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Graphic 1: Revenue analytic visualization map */}
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b">
                <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <BarChart3 className="text-sky-500 h-4 w-4" />
                  <span>Interactive Monthly Income Trends (FY 2026)</span>
                </h3>
                <span className="text-[10px] text-gray-400 font-mono">Real-time update</span>
              </div>
              
              <div className="h-60 w-full flex items-end justify-between pt-6 px-4">
                {[
                  { month: 'Jan', amount: 150000, color: 'bg-slate-300' },
                  { month: 'Feb', amount: 180000, color: 'bg-slate-350' },
                  { month: 'Mar', amount: 240000, color: 'bg-slate-400' },
                  { month: 'Apr', amount: 320000, color: 'bg-slate-450' },
                  { month: 'May (L)', amount: monthlyIncome, color: 'bg-sky-500' }
                ].map((item, idx) => {
                  const maxAmt = 350000;
                  const ratio = (item.amount / maxAmt) * 100;
                  return (
                    <div key={idx} className="flex flex-col items-center space-y-2 w-full text-center group">
                      <div className="text-[10px] font-mono font-bold text-gray-700 dark:text-gray-300 opacity-0 group-hover:opacity-100 transition duration-150">
                        LKR {Math.floor(item.amount / 1000)}k
                      </div>
                      <div 
                        className={`w-12 rounded-t-lg transition-all duration-500 hover:opacity-85 ${item.color}`}
                        style={{ height: `${ratio}%`, minHeight: '20px' }}
                      />
                      <span className="text-[10px] font-semibold text-gray-500">{item.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Graphic 2: Target Lead Campaign Funnel */}
            <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b">
                <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <TrendingUp className="text-indigo-500 h-4 w-4" />
                  <span>Facebook Lead Funnel</span>
                </h3>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>1. Social Ad Impressions</span>
                    <strong className="text-gray-700 dark:text-gray-300">12,400</strong>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div className="bg-slate-400 h-full rounded-full" style={{ width: '100%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>2. Direct Leads Generated</span>
                    <strong className="text-gray-700 dark:text-gray-300 font-mono">{leads.length}</strong>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div className="bg-sky-400 h-full rounded-full" style={{ width: `${(leads.length / 30) * 100}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>3. Inquiries converted</span>
                    <strong className="text-gray-700 dark:text-gray-300 font-mono">{convertedLeads}</strong>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div className="bg-indigo-400 h-full rounded-full" style={{ width: `${(convertedLeads / leads.length) * 100}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>4. Registered Applicants</span>
                    <strong className="text-gray-700 dark:text-gray-300 font-mono">
                      {students.filter(s => s.stage !== 'Inquiry').length}
                    </strong>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-400 h-full rounded-full" style={{ width: '25%' }} />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SECTION 2: PERSONALIZED CONSULTANT METRICS WORKSPACE */}
      {role === 'Consultant' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center space-x-1 pb-2 border-b">
              <PhoneCall className="h-4 w-4 text-sky-500" />
              <span>Assigned Active Leads ({leads.filter(l => l.assignedConsultant === 'Viraj').length})</span>
            </h3>
            
            <div className="space-y-3">
              {leads.filter(l => l.assignedConsultant === 'Viraj').map(l => (
                <div key={l.id} className="text-xs bg-gray-50 dark:bg-gray-900 p-3 rounded-lg flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-gray-950 dark:text-gray-100">{l.name}</h4>
                    <span className="font-mono text-gray-500 block">{l.phone}</span>
                    <span className="inline-block text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-700 px-1.5 py-0.2 rounded mt-1.5">{l.interestedCountry}</span>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold ${
                    l.status === 'New' ? 'bg-sky-100 text-sky-850' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {l.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center space-x-1 pb-2 border-b">
              <Users className="h-4 w-4 text-sky-500" />
              <span>Registered applicants ({students.filter(s => s.assignedConsultant === 'Viraj').length})</span>
            </h3>

            <div className="space-y-3">
              {students.filter(s => s.assignedConsultant === 'Viraj').map(s => (
                <button
                  key={s.id}
                  onClick={() => setSelectedStudentId(s.id)}
                  className="w-full text-left text-xs bg-gray-50 dark:bg-gray-900 p-3 rounded-lg flex justify-between items-center hover:bg-sky-50 dark:hover:bg-slate-800 transition"
                >
                  <div>
                    <span className="font-mono text-[10px] text-sky-500">{s.id}</span>
                    <h4 className="font-bold text-gray-950 dark:text-gray-100 mt-0.5">{s.name}</h4>
                    <span className="text-[10px] text-gray-550 italic block mt-0.5 truncate max-w-[200px]">{s.program}</span>
                  </div>
                  <span className="bg-sky-50 dark:bg-sky-950/20 text-sky-700 dark:text-sky-300 text-[10px] px-1.5 py-0.5 rounded capitalize">
                    {s.stage}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center space-x-1 pb-2 border-b">
              <TrendingUp className="h-4 w-4 text-sky-500" />
              <span>Follow-ups & Monthly targets</span>
            </h3>

            <div className="space-y-4 text-xs">
              <div className="bg-sky-50 dark:bg-sky-950/20 p-3 rounded-lg text-xs">
                <span className="text-gray-500">Monthly Conversion goal</span>
                <div className="flex justify-between items-end mt-1 text-gray-700 dark:text-gray-300">
                  <strong className="text-lg font-bold">42% achieved</strong>
                  <span>5 / 12 applicants finalized</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-2">
                  <div className="bg-sky-500 h-1.5 rounded-full" style={{ width: '42%' }} />
                </div>
              </div>

              <div className="space-y-2">
                <strong className="text-[10px] block uppercase text-gray-400">Quick Checklist:</strong>
                <p className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>Call back Greece study lead tomorrow morning</span>
                </p>
                <p className="flex items-center space-x-1 text-gray-600 dark:text-gray-300">
                  <Clock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                  <span>Review Pasan passport expiration check details</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: SYSTEM REQUIREMENT SECTOR CHECKLISTS FOR CO-PARTNERS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Sub-section 1: Admissions Officer checklist */}
        <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-xs border border-gray-100 dark:border-gray-800 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center space-x-1.5 pb-2 border-b">
            <Clock className="h-4 w-4 text-sky-500" />
            <span>Admissions Pending Tasks</span>
          </h4>
          <div className="space-y-2">
            {tasks.filter(t => t.category === 'Admissions' || t.category === 'Documentation').slice(0, 3).map((tsk) => (
              <div key={tsk.id} className="text-xs p-2.5 bg-gray-50 dark:bg-gray-900 rounded-lg flex justify-between items-start">
                <div>
                  <h5 className="font-bold text-gray-900 dark:text-white">{tsk.title}</h5>
                  <span className="text-[10px] text-gray-400 block mt-0.5">Deadline: {tsk.deadline}</span>
                </div>
                <span className={`text-[10px] px-1.5 py-0.2 rounded ${
                  tsk.priority === 'High' ? 'bg-rose-100 text-rose-800' : 'bg-gray-100 text-gray-700'
                }`}>
                  {tsk.priority}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sub-section 2: Consultant active ledger summary */}
        <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-xs border border-gray-100 dark:border-gray-800 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center space-x-1.5 pb-2 border-b">
            <Briefcase className="h-4 w-4 text-sky-500" />
            <span>Consultants ongoing work</span>
          </h4>
          <div className="space-y-2">
            {students.slice(0, 3).map((st) => (
              <div 
                key={st.id} 
                className="text-xs p-2.5 bg-gray-50 dark:bg-gray-900 rounded-lg flex justify-between items-center hover:bg-sky-50 dark:hover:bg-slate-800 cursor-pointer"
                onClick={() => setSelectedStudentId(st.id)}
              >
                <div>
                  <span className="font-mono text-[9px] text-sky-600 block">{st.id}</span>
                  <h5 className="font-bold text-gray-900 dark:text-white">{st.name}</h5>
                </div>
                <span className="text-[10px] bg-sky-100 dark:bg-sky-950/40 text-sky-850 px-2 py-0.5 rounded font-mono font-semibold">
                  {st.stage}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sub-section 3: Digital Media tasks and campaign check */}
        <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-xs border border-gray-100 dark:border-gray-800 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center space-x-1.5 pb-2 border-b">
            <TrendingUp className="h-4 w-4 text-sky-500" />
            <span>Digital Media tasks & stats</span>
          </h4>
          <div className="space-y-3">
            {tasks.filter(t => t.category === 'Digital media').map((tsk) => (
              <div key={tsk.id} className="text-xs p-2.5 bg-gray-55 dark:bg-gray-900 bg-gray-50 rounded-lg space-y-1.5">
                <div className="flex justify-between items-start">
                  <h5 className="font-bold text-gray-900 dark:text-white">{tsk.title}</h5>
                  <span className="bg-indigo-50 text-indigo-700 text-[9px] px-1.5 py-0.2 rounded font-mono uppercase font-bold">
                    Ads
                  </span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-gray-400">
                  <span>Assigned: {tsk.assignedTo}</span>
                  <span>Due {tsk.deadline}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
