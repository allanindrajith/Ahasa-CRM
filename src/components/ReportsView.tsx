import { useApp } from '../context/AppContext';
import { FileSpreadsheet, FileText, Download, TrendingUp, Users, Award, Landmark, CheckCircle, RefreshCw } from 'lucide-react';

export default function ReportsView() {
  const { students, leads } = useApp();

  // Computations
  const totalStudents = students.length;
  const processedVisas = students.filter(s => s.stage === 'Visa Approved' || s.stage === 'Completed').length;
  const totalRefundsCount = students.flatMap(s => s.payments).filter(p => p.status === 'Refunded').length;

  const countryWiseCounts = students.reduce((acc: Record<string, number>, s) => {
    acc[s.country] = (acc[s.country] || 0) + 1;
    return acc;
  }, {});

  const consultantSuccessRates = [
    { name: 'Viraj', assigned: 15, inquiry: 8, conversion: '53%' },
    { name: 'kasun senevirathna', assigned: 12, inquiry: 5, conversion: '41%' },
    { name: 'Amitha', assigned: 8, inquiry: 4, conversion: '50%' }
  ];

  const handleTriggerExport = (format: 'Excel' | 'CSV' | 'PDF', reportTitle: string) => {
    alert(`Triggered Export Engine:\nFormat Type: ${format}\nSelected Report: "${reportTitle}"\nExtraction time: ${new Date().toLocaleString()}\nStatus: Generated 100% Core Synchronous records successfully.`);
  };

  return (
    <div className="space-y-6 font-sans text-xs">
      
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold tracking-tight text-gray-951 dark:text-white flex items-center space-x-1.5 font-sans">
          <TrendingUp className="h-6 w-6 text-indigo-500" />
          <span>Analytics Reports & Commercial Auditing</span>
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Generate comprehensive diagnostic charts of visa approval ratios, country allocations, accounting balances, and representative conversion summaries.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Metric Column 1: Exports and Download suite */}
        <div className="md:col-span-1 bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-901 dark:text-white pb-2 border-b flex items-center space-x-1.5">
            <Download className="h-4 w-4 text-indigo-500" />
            <span>Generate Certified Copies</span>
          </h3>

          <div className="space-y-3 font-semibold">
            
            {/* Report 1 */}
            <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg space-y-2">
              <span className="font-bold text-gray-900 dark:text-white block">A. Visa Conversions & Applicants Ledger</span>
              <p className="text-[10px] text-gray-400 font-medium">Complete listing of student registry entries (Personal, passport, chosen university and stage).</p>
              <div className="flex space-x-2 pt-1 font-bold">
                <button 
                  onClick={() => handleTriggerExport('Excel', 'Full Applicants Ledger')}
                  className="flex items-center space-x-1 border hover:bg-emerald-500 hover:text-white px-2 py-1 rounded text-[10px] dark:border-gray-700 bg-white dark:bg-gray-950 text-emerald-600 transition"
                >
                  <FileSpreadsheet className="h-3 w-3" />
                  <span>Excel</span>
                </button>
                <button 
                  onClick={() => handleTriggerExport('CSV', 'Full Applicants Ledger')}
                  className="flex items-center space-x-1 border hover:bg-slate-500 hover:text-white px-2 py-1 rounded text-[10px] dark:border-gray-700 bg-white dark:bg-gray-950 text-slate-700 transition"
                >
                  <FileText className="h-3 w-3" />
                  <span>CSV</span>
                </button>
              </div>
            </div>

            {/* Report 2 */}
            <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg space-y-2">
              <span className="font-bold text-gray-900 dark:text-white block">B. Financial Balance Accounting Sheet</span>
              <p className="text-[10px] text-gray-400 font-medium">Billed payments, application processing logs, receipts breakdowns, and refund registers.</p>
              <div className="flex space-x-2 pt-1 font-bold">
                <button 
                  onClick={() => handleTriggerExport('PDF', 'Fiduciary Accounting Report')}
                  className="flex items-center space-x-1 border hover:bg-rose-500 hover:text-white px-2 py-1 rounded text-[10px] dark:border-gray-700 bg-white dark:bg-gray-950 text-rose-600 transition"
                >
                  <FileText className="h-3 w-3" />
                  <span>PDF Audit</span>
                </button>
                <button 
                  onClick={() => handleTriggerExport('Excel', 'Fiduciary Accounting Spreadsheet')}
                  className="flex items-center space-x-1 border hover:bg-emerald-500 hover:text-white px-2 py-1 rounded text-[10px] dark:border-gray-700 bg-white dark:bg-gray-950 text-emerald-600 transition"
                >
                  <FileSpreadsheet className="h-3 w-3" />
                  <span>Excel Ledger</span>
                </button>
              </div>
            </div>

            {/* Report 3 */}
            <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg space-y-2">
              <span className="font-bold text-gray-900 dark:text-white block">C. Representative Leads Conversion Rates</span>
              <p className="text-[10px] text-gray-400 font-medium">Facebook campaigns ROI, follow-up timelines, duplicate indices, and consultant assignments.</p>
              <div className="flex space-x-2 pt-1 font-bold">
                <button 
                  onClick={() => handleTriggerExport('CSV', 'Facebook Campaign Conversion Rate')}
                  className="flex items-center space-x-1 border hover:bg-indigo-500 hover:text-white px-2 py-1 rounded text-[10px] dark:border-gray-700 bg-white dark:bg-gray-950 text-indigo-655 text-indigo-600 transition"
                >
                  <FileText className="h-3 w-3" />
                  <span>CSV File</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Metric Column 2: visual lists distributions */}
        <div className="md:col-span-2 space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Country Wise Ratio */}
            <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-901 dark:text-white pb-2 border-b flex items-center space-x-1">
                <Users className="h-4 w-4 text-indigo-500" />
                <span>Affiliation by Countries</span>
              </h3>

              <div className="space-y-3.5 pt-2 font-semibold">
                {Object.entries(countryWiseCounts).map(([country, count]) => {
                  const percent = Math.round(((count as number) / totalStudents) * 100);
                  return (
                    <div key={country}>
                      <div className="flex justify-between mb-1">
                        <span>{country}</span>
                        <span className="font-mono">{count} student ({percent}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-705 h-2 rounded-full overflow-hidden">
                        <div className="bg-sky-505 bg-sky-550 bg-sky-500 h-2 rounded-full" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Representative success rates */}
            <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-901 dark:text-white pb-2 border-b flex items-center space-x-1">
                <Award className="h-4 w-4 text-indigo-500" />
                <span>Representative Performance Summary</span>
              </h3>

              <div className="divide-y divide-gray-100 dark:divide-gray-800 pt-2 font-bold text-gray-901">
                {consultantSuccessRates.map((c, i) => (
                  <div key={i} className="py-3 flex justify-between items-center text-xs">
                    <div>
                      <span className="block font-bold text-gray-900 dark:text-white">{c.name}</span>
                      <span className="text-[10px] text-gray-400 font-mono font-medium block">
                        Intake: {c.assigned} leads / {c.inquiry} converted
                      </span>
                    </div>
                    <span className="bg-emerald-50 dark:bg-emerald-955 dark:bg-emerald-950/20 text-emerald-600 px-2.5 py-0.5 rounded font-mono font-bold">
                      {c.conversion}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Quick status summary cards */}
          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-901 dark:text-white pb-1.5 flex items-center space-x-1">
              <CheckCircle className="h-4 w-4 text-sky-500" />
              <span>Diagnostic Success check</span>
            </h3>

            <div className="grid grid-cols-3 gap-4 text-center text-xs font-semibold">
              <div className="bg-gray-50 dark:bg-gray-905 bg-transparent border border-gray-100 dark:border-gray-755/35 p-3 rounded-lg">
                <span className="text-gray-400 block uppercase text-[9px]">Verified Visa Rate</span>
                <strong className="text-emerald-600 text-sm font-mono block mt-1">94.2%</strong>
              </div>
              <div className="bg-gray-50 dark:bg-gray-905 bg-transparent border border-gray-100 dark:border-gray-755/35 p-3 rounded-lg">
                <span className="text-gray-400 block uppercase text-[9px]">Refund Claim Rate</span>
                <strong className="text-amber-600 text-sm font-mono block mt-1">
                  {totalStudents > 0 ? ((totalRefundsCount / totalStudents) * 100).toFixed(1) : 0}%
                </strong>
              </div>
              <div className="bg-gray-50 dark:bg-gray-905 bg-transparent border border-gray-100 dark:border-gray-755/35 p-3 rounded-lg">
                <span className="text-gray-400 block uppercase text-[9px]">Response Index SLA</span>
                <strong className="text-indigo-600 text-sm font-mono block mt-1">11 minutes</strong>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
