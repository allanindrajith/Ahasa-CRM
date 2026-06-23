import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Globe, GraduationCap, Award, BookOpen, AlertCircle, DollarSign, Calendar, FileText, CheckCircle } from 'lucide-react';
import { UniversityProgram } from '../types';

export default function ProgramsView() {
  const { programs } = useApp();
  
  // Faceted Search State
  const [selectedCountry, setSelectedCountry] = useState<string>('Lithuania');
  const [selectedUniv, setSelectedUniv] = useState<string>('');
  const [selectedDegree, setSelectedDegree] = useState<'All' | 'Bachelor' | 'Master' | 'PhD'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Detailed Program Drawer Selection
  const [currProg, setCurrProg] = useState<UniversityProgram | null>(null);

  // Faceted dynamic lists
  const availableCountries: string[] = Array.from(new Set(programs.map(p => p.country)));
  
  const universitiesInCountry: string[] = Array.from(
    new Set(programs.filter(p => p.country === selectedCountry).map(p => p.university))
  );

  // Filter programs based on faceting
  const filteredPrograms = programs.filter(p => {
    const matchesCountry = p.country === selectedCountry;
    const matchesUniv = !selectedUniv || p.university === selectedUniv;
    const matchesDegree = selectedDegree === 'All' || p.degreeType === selectedDegree;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.university.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCountry && matchesUniv && matchesDegree && matchesSearch;
  });

  // Auto-select first university when country changes to keep flow elegant
  const handleCountryClick = (country: string) => {
    setSelectedCountry(country);
    setSelectedUniv(''); // Show all universities of that country first
    setCurrProg(null);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center space-x-1.5 animate-fade-in">
          <GraduationCap className="h-6 w-6 text-sky-505 text-sky-500" />
          <span>Smart Program Eligibility Search Engine</span>
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Select target country and academic institution to analyze eligibility criteria, intake periods, IELTS caps, and tuition fees.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Facet Sidebar selectors */}
        <div className="lg:col-span-1 space-y-4">
          
          {/* Country Selection */}
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xs border border-gray-100 dark:border-gray-800 space-y-3">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-1">
              <Globe className="h-3.5 w-3.5 text-sky-500" />
              <span>1. Target Countries</span>
            </h3>
            <div className="space-y-1">
              {availableCountries.map(country => (
                <button
                  key={country}
                  onClick={() => handleCountryClick(country)}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg font-semibold flex items-center justify-between transition ${
                    selectedCountry === country 
                      ? 'bg-sky-500 text-white shadow-xs' 
                      : 'hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <span>{country}</span>
                  {selectedCountry === country && <div className="h-1.5 w-1.5 bg-white rounded-full" />}
                </button>
              ))}
            </div>
          </div>

          {/* Institution List Facet */}
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xs border border-gray-100 dark:border-gray-800 space-y-3">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              2. Filter by University
            </h3>
            <div className="space-y-1">
              <button
                onClick={() => { setSelectedUniv(''); setCurrProg(null); }}
                className={`w-full text-left text-xs px-3 py-2 rounded-lg transition font-semibold truncate ${
                  selectedUniv === '' 
                    ? 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/20' 
                    : 'text-gray-655 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900'
                }`}
              >
                Show All ({universitiesInCountry.length})
              </button>
              {universitiesInCountry.map(univ => (
                <button
                  key={univ}
                  onClick={() => { setSelectedUniv(univ); setCurrProg(null); }}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg transition font-semibold truncate block ${
                    selectedUniv === univ 
                      ? 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/20 font-bold' 
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-105 hover:bg-gray-100 dark:hover:bg-gray-900'
                  }`}
                  title={univ}
                >
                  {univ}
                </button>
              ))}
            </div>
          </div>

          {/* Academic Degrees Filter */}
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xs border border-gray-100 dark:border-gray-800 space-y-3">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              3. Academic Degree Type
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              {(['All', 'Bachelor', 'Master', 'PhD'] as const).map(deg => (
                <button
                  key={deg}
                  onClick={() => { setSelectedDegree(deg); setCurrProg(null); }}
                  className={`py-1.5 px-2 rounded font-semibold text-center text-[11px] border transition ${
                    selectedDegree === deg 
                      ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/25 text-sky-600 dark:text-sky-400 font-bold' 
                      : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-450'
                  }`}
                >
                  {deg}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Detailed course list / Single program analytics card */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Search programs query field */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search curriculum or specific university courses..."
              className="w-full text-xs font-medium rounded-xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-800 pl-10 pr-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500 shadow-xs"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Degree Program List Card */}
            <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-xs border border-gray-100 dark:border-gray-800 space-y-4">
              <h3 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider pb-2 border-b">
                Available Curriculums found ({filteredPrograms.length})
              </h3>

              <div className="divide-y divide-gray-100 dark:divide-gray-850 max-h-[450px] overflow-y-auto pr-1">
                {filteredPrograms.length === 0 ? (
                  <p className="text-xs text-gray-450 italic py-8 text-center">No matching degrees found in selected country and parameters.</p>
                ) : (
                  filteredPrograms.map((prog) => (
                    <button
                      key={prog.id}
                      onClick={() => setCurrProg(prog)}
                      className={`w-full text-left py-3.5 px-3 rounded-lg block transition text-xs space-y-1.5 ${
                        currProg?.id === prog.id 
                          ? 'bg-sky-50 dark:bg-sky-955 dark:bg-sky-950/20 border-l-4 border-sky-505 border-sky-500' 
                          : 'hover:bg-gray-50/50 dark:hover:bg-gray-900'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <span className="text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-800 px-1.5 py-0.2 rounded font-mono font-bold uppercase shrink-0">
                          {prog.degreeType}
                        </span>
                        <strong className="text-emerald-600 dark:text-emerald-400 font-mono text-[10px]">
                          {prog.tuitionFeesFormatted}
                        </strong>
                      </div>
                      <h4 className="font-bold text-gray-950 dark:text-gray-100 leading-tight">{prog.name}</h4>
                      <p className="text-[10px] text-gray-500 truncate">{prog.university}</p>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Selected Curriculum Details Card */}
            <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 space-y-4">
              {currProg ? (
                <div className="space-y-4">
                  <div className="pb-3 border-b space-y-2">
                    <span className="text-[10px] font-bold text-sky-550 text-sky-500 tracking-wider block font-mono">{currProg.university}</span>
                    <h3 className="text-sm font-bold text-gray-950 dark:text-gray-100 leading-tight">{currProg.name}</h3>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/25 text-emerald-800 dark:text-emerald-300 text-[10px] rounded font-mono font-bold">
                        Tuition: {currProg.tuitionFeesFormatted}
                      </span>
                      <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 text-[10px] rounded font-mono">
                        Duration: {currProg.duration}
                      </span>
                    </div>
                  </div>

                  {/* Criteria indicators */}
                  <div className="space-y-3.5 text-xs">
                    
                    {/* IELTS Requirements */}
                    <div className="bg-amber-50 dark:bg-amber-950/15 p-3 rounded-lg border border-amber-200/30 flex items-start space-x-3">
                      <Award className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold block uppercase tracking-wider">IELTS Threshold</span>
                        <p className="text-gray-800 dark:text-gray-200 font-bold mt-0.5">{currProg.ieltsRequirement}</p>
                      </div>
                    </div>

                    {/* GPA thresholds */}
                    <div className="bg-sky-50/50 dark:bg-sky-950/15 p-3 rounded-lg border border-sky-200/30 flex items-start space-x-3">
                      <GraduationCap className="h-5 w-5 text-sky-505 text-sky-500 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] text-sky-505 font-bold block uppercase tracking-wider">Required GPA</span>
                        <p className="text-gray-850 dark:text-gray-150 font-bold mt-0.5 text-gray-800 dark:text-gray-200">{currProg.gpaRequirement}</p>
                      </div>
                    </div>

                    {/* Campus Location */}
                    <div className="space-y-1">
                      <span className="text-gray-400 text-[10px] uppercase font-bold block">HQ Campus Location</span>
                      <p className="text-gray-800 dark:text-gray-200 font-medium font-mono">{currProg.campusDetails}</p>
                    </div>

                    {/* Intakes */}
                    <div className="space-y-1">
                      <span className="text-gray-400 text-[10px] uppercase font-bold block">Available Intakes</span>
                      <div className="flex space-x-2 pt-1">
                        {currProg.intakeDates.map(intake => (
                          <span key={intake} className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-mono text-[10px] px-2 py-0.5 rounded font-bold border dark:border-gray-700">
                            {intake}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Scholarship Opportunities */}
                    <div className="p-3 bg-emerald-500/5 text-emerald-800 dark:text-emerald-300 rounded-lg text-xs leading-relaxed">
                      <span className="font-bold block text-[10px] uppercase text-emerald-600 dark:text-emerald-400 mb-1">Scholarships details:</span>
                      {currProg.scholarshipInfo || 'Standard partner discount applies.'}
                    </div>

                    {/* Credentials to upload checklist */}
                    <div className="space-y-2 border-t pt-3">
                      <span className="text-gray-400 text-[10px] uppercase font-bold block">Required Document Dossier</span>
                      <div className="space-y-1">
                        {currProg.requiredDocuments.map((doc, index) => (
                          <p key={index} className="flex items-center space-x-1.5 text-gray-700 dark:text-gray-300">
                            <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                            <span>{doc}</span>
                          </p>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              ) : (
                <div className="h-80 flex flex-col items-center justify-center text-center p-6 text-gray-400 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
                  <GraduationCap className="h-10 w-10 text-gray-300 mb-2 animate-bounce-slow" />
                  <span className="text-xs font-semibold">Select an Academic Curriculum</span>
                  <p className="text-[10px] text-gray-500 mt-1">
                    Click any course on the left list to inspect IELTS limits, enrollment criteria, scholarship allocations, and fees.
                  </p>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
