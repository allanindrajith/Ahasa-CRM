import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Plus, Filter, FileSpreadsheet, Copy, FileText, Check, ArrowUpDown, Trash, Eye, Calendar, Award, X } from 'lucide-react';
import { Student } from '../types';

export default function ApplicantsView() {
  const { 
    students, 
    setStudents, 
    setSelectedStudentId, 
    createStudentFromForm,
    role
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCountry, setFilterCountry] = useState('All');
  const [filterUniversity, setFilterUniversity] = useState('All');
  const [filterStage, setFilterStage] = useState('All');
  const [showFilters, setShowFilters] = useState(true);
  
  // Registration form state
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [newRegName, setNewRegName] = useState('');
  const [newRegPhone, setNewRegPhone] = useState('');
  const [newRegEmail, setNewRegEmail] = useState('');
  const [newRegDob, setNewRegDob] = useState('2000-01-01');
  const [newRegPassport, setNewRegPassport] = useState('');
  const [newRegCountry, setNewRegCountry] = useState('Lithuania');
  const [newRegUniv, setNewRegUniv] = useState('Vilnius Gediminas Technical University');
  const [newRegProg, setNewRegProg] = useState('BSc in Transport Logistics');
  const [newRegIelts, setNewRegIelts] = useState('6.0');
  const [newRegGpa, setNewRegGpa] = useState('3.0');

  // Multi Filtering logic
  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.passportNo.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCountry = filterCountry === 'All' || student.country === filterCountry;
    const matchesUniv = filterUniversity === 'All' || student.university === filterUniversity;
    const matchesStage = filterStage === 'All' || student.stage === filterStage;

    return matchesSearch && matchesCountry && matchesUniv && matchesStage;
  });

  const uniqueCountries = Array.from(new Set(students.map(s => s.country)));
  const uniqueUniversities = Array.from(new Set(students.map(s => s.university)));
  const uniqueStages = Array.from(new Set(students.map(s => s.stage)));

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createStudentFromForm({
      name: newRegName,
      phone: newRegPhone,
      email: newRegEmail,
      dob: newRegDob,
      passportNo: newRegPassport,
      country: newRegCountry,
      university: newRegUniv,
      program: newRegProg,
      ieltsScore: newRegIelts,
      gpa: newRegGpa,
      stage: 'Documents Pending',
      assignedConsultant: role === 'Consultant' ? 'Viraj' : 'kasun senevirathna',
      admissionsOfficer: 'Tashiya'
    });
    // Reset state & close
    setNewRegName('');
    setNewRegPhone('');
    setNewRegEmail('');
    setNewRegPassport('');
    setShowRegisterForm(false);
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm(`Are you sure you want to completely remove applicant ${id} from database?`)) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header operations bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">Roster Applicant Directory</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Add registered students, update current stage comment checklists, scan passport, and review admissions progress.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-1 border px-3 py-2 rounded-lg text-xs font-semibold bg-white dark:bg-gray-800 hover:bg-gray-55 dark:hover:bg-slate-705 text-gray-700 dark:text-gray-300 transition"
          >
            <Filter className="h-3.5 w-3.5" />
            <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
          </button>
          <button
            onClick={() => setShowRegisterForm(true)}
            className="flex items-center space-x-1 bg-emerald-500 hover:bg-emerald-600 text-white px-3.5 py-2 rounded-lg text-xs font-bold transition shadow"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Student</span>
          </button>
        </div>
      </div>

      {/* FILTER PANEL */}
      {showFilters && (
        <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-800 space-y-4 shadow-xs">
          <h4 className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">Advanced Filter Suite</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-[10px] text-gray-500 mb-1 font-semibold uppercase">Target Country</label>
              <select
                className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1.5 text-gray-900 dark:text-white focus:outline-none"
                value={filterCountry}
                onChange={(e) => setFilterCountry(e.target.value)}
              >
                <option value="All">All Countries</option>
                {uniqueCountries.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-gray-500 mb-1 font-semibold uppercase">Designated University</label>
              <select
                className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1.5 text-gray-900 dark:text-white focus:outline-none"
                value={filterUniversity}
                onChange={(e) => setFilterUniversity(e.target.value)}
              >
                <option value="All">All Universities (Lithuania/Sweden)</option>
                {uniqueUniversities.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-[10px] text-gray-500 mb-1 font-semibold uppercase">Visa Progress Stage</label>
              <select
                className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1.5 text-gray-905 dark:text-white focus:outline-none"
                value={filterStage}
                onChange={(e) => setFilterStage(e.target.value)}
              >
                <option value="All">All Workflow Stages</option>
                {uniqueStages.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            {/* Quick search */}
            <div>
              <label className="block text-[10px] text-gray-500 mb-1 font-semibold uppercase">Roster Search Box</label>
              <div className="relative">
                <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="ID, Name or Passport..."
                  className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 pl-8 pr-3 py-1.5 text-gray-900 dark:text-white focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2 border-t dark:border-gray-750">
            <button
              onClick={() => {
                setFilterCountry('All');
                setFilterUniversity('All');
                setFilterStage('All');
                setSearchQuery('');
              }}
              className="text-[11px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 uppercase font-bold tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        </div>
      )}

      {/* EXPORT WORKSPACE UTILS */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex space-x-2 overflow-x-auto text-xs py-0.5 font-semibold text-gray-655 text-gray-600">
          <button onClick={() => alert('Dossier indices copied to clipboard.')} className="flex items-center space-x-1 border px-3 py-1.5 rounded-md hover:bg-gray-50 bg-white dark:bg-gray-900 dark:border-gray-700 dark:text-gray-300">
            <Copy className="h-3 w-3 text-sky-500" />
            <span>Copy Rows</span>
          </button>
          <button onClick={() => alert('Excel compilation triggered.')} className="flex items-center space-x-1 border px-3 py-1.5 rounded-md hover:bg-gray-50 bg-white dark:bg-gray-900 dark:border-gray-700 dark:text-gray-300">
            <FileSpreadsheet className="h-3 w-3 text-emerald-500" />
            <span>Excel Export</span>
          </button>
          <button onClick={() => alert('CSV file generated.')} className="flex items-center space-x-1 border px-3 py-1.5 rounded-md hover:bg-gray-50 bg-white dark:bg-gray-900 dark:border-gray-700 dark:text-gray-300">
            <FileText className="h-3 w-3 text-indigo-500" />
            <span>CSV Export</span>
          </button>
        </div>

        <div className="text-[11px] text-gray-450 text-gray-500 font-mono">
          Showing <strong>{filteredStudents.length}</strong> of {students.length} recorded applicants
        </div>
      </div>

      {/* APPLICANTS TABULAR LIST */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 dark:bg-gray-900 text-[10px] text-gray-500 uppercase tracking-wider font-mono border-b dark:border-gray-800">
              <tr>
                <th className="py-4.5 px-6">Roster Applicant ID (Student)</th>
                <th className="py-4.5 px-3">Primary Country</th>
                <th className="py-4.5 px-3">Full Student Name</th>
                <th className="py-2 px-3">Passport No</th>
                <th className="py-2 px-3">Designated University</th>
                <th className="py-2 px-3">Assigned Agent (Consultant)</th>
                <th className="py-2 px-3">Workflow Stage Status</th>
                <th className="py-2 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium text-gray-900 dark:text-gray-100">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-xs text-gray-450 italic">
                    No registered applicants matched your filter configurations or search criteria.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((st) => (
                  <tr key={st.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-950/40 transition">
                    
                    {/* ID */}
                    <td className="py-4 px-6">
                      <button 
                        onClick={() => setSelectedStudentId(st.id)}
                        className="font-mono font-bold text-sky-505 text-sky-500 hover:underline inline-flex items-center space-x-1"
                      >
                        <span>{st.id}</span>
                      </button>
                    </td>

                    {/* Country flag */}
                    <td className="py-4 px-3 font-semibold">
                      {st.country}
                    </td>

                    {/* Student Name */}
                    <td className="py-4 px-3">
                      <div className="font-bold text-gray-900 dark:text-white">{st.name}</div>
                      <span className="text-[10px] text-gray-400 block font-mono">{st.email}</span>
                    </td>

                    {/* Passport */}
                    <td className="py-4 px-3 font-mono">{st.passportNo || 'Pending'}</td>

                    {/* University */}
                    <td className="py-4 px-3 truncate max-w-[150px]">{st.university}</td>

                    {/* Consultant */}
                    <td className="py-4 px-3 italic">{st.assignedConsultant}</td>

                    {/* Stage status bar */}
                    <td className="py-4 px-3">
                      <span className="inline-block text-[10px] font-mono font-bold px-2 py-0.5 bg-sky-50 dark:bg-sky-950/30 text-sky-500 rounded border border-sky-400/20 capitalize">
                        {st.stage}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end space-x-1.5">
                        <button
                          onClick={() => setSelectedStudentId(st.id)}
                          className="bg-sky-50 dark:bg-sky-950/20 hover:bg-sky-500 text-sky-600 dark:text-sky-300 hover:text-white p-1.5 rounded transition"
                          title="Open Comprehensive Document Drawer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteStudent(st.id)}
                          className="hover:bg-rose-500 text-rose-500 hover:text-white p-1.5 rounded transition"
                          title="Expunge applicant"
                        >
                          <Trash className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* APPLICANT REGISTRATION WIZARD FORM MODAL */}
      {showRegisterForm && (
        <div className="fixed inset-0 z-50 overflow-y-auto font-sans">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowRegisterForm(false)} />

          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-2xl border border-gray-150 dark:border-gray-800 space-y-4">
              
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-sm uppercase tracking-wide font-black text-gray-900 dark:text-white">
                  Student Registration Enrollment Wizard
                </h3>
                <button onClick={() => setShowRegisterForm(false)} className="text-gray-400 hover:text-gray-700">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-500 mb-1 font-bold">Full Student Name (As in Passport)</label>
                    <input
                      type="text"
                      className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                      placeholder="e.g. Manappuruma Pasan Janendra"
                      required
                      value={newRegName}
                      onChange={(e) => setNewRegName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-gray-500 mb-1 font-bold">Telephone Contact</label>
                    <input
                      type="tel"
                      className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                      placeholder="e.g. 0712322878"
                      required
                      value={newRegPhone}
                      onChange={(e) => setNewRegPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-500 mb-1 font-bold">Email Address</label>
                    <input
                      type="email"
                      className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white focus:outline-none"
                      placeholder="e.g. pasan@gmail.com"
                      required
                      value={newRegEmail}
                      onChange={(e) => setNewRegEmail(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-gray-500 mb-1 font-bold">Passport Identification No</label>
                    <input
                      type="text"
                      className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-900 dark:text-white focus:outline-none"
                      placeholder="e.g. NB3390173"
                      required
                      value={newRegPassport}
                      onChange={(e) => setNewRegPassport(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-gray-500 mb-1 font-bold">Target Country</label>
                    <select
                      className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 py-2 text-gray-900 dark:text-white focus:outline-none"
                      value={newRegCountry}
                      onChange={(e) => setNewRegCountry(e.target.value)}
                    >
                      <option value="Lithuania">Lithuania</option>
                      <option value="Sweden">Sweden</option>
                      <option value="Australia">Australia</option>
                      <option value="Canada">Canada</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-500 mb-1 font-bold">Designated University</label>
                    <input
                      type="text"
                      className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2"
                      value={newRegUniv}
                      onChange={(e) => setNewRegUniv(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-gray-500 mb-1 font-bold">Core Program Curriculum</label>
                    <input
                      type="text"
                      className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2"
                      value={newRegProg}
                      onChange={(e) => setNewRegProg(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t pt-3">
                  <div>
                    <label className="block text-gray-500 mb-1 block">Prior GPA / Academics Rating</label>
                    <input
                      type="text"
                      className="w-full text-xs rounded border border-gray-300 px-3 py-2 bg-white dark:bg-gray-900 dark:border-gray-700"
                      placeholder="e.g. 3.2"
                      value={newRegGpa}
                      onChange={(e) => setNewRegGpa(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-gray-500 mb-1 block">Expected IELTS Band</label>
                    <input
                      type="text"
                      className="w-full text-xs rounded border border-gray-300 px-3 py-2 bg-white dark:bg-gray-900 dark:border-gray-700"
                      placeholder="e.g. 6.5"
                      value={newRegIelts}
                      onChange={(e) => setNewRegIelts(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-gray-500 mb-1 block">Birth Date</label>
                    <input
                      type="date"
                      className="w-full text-xs rounded border border-gray-300 px-3 py-2 bg-white dark:bg-gray-900 dark:border-gray-700"
                      value={newRegDob}
                      onChange={(e) => setNewRegDob(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-4 border-t dark:border-gray-800">
                  <button
                    type="button"
                    onClick={() => setShowRegisterForm(false)}
                    className="border px-4 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-emerald-500 text-white font-bold px-5 py-2 rounded-lg hover:bg-emerald-600 shadow"
                  >
                    Submit Enrollment File
                  </button>
                </div>

              </form>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
