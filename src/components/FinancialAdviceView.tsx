import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Landmark, Search, Landmark as Bank, DollarSign, Calculator, HelpCircle, Save, Download, FileText, CheckCircle2 } from 'lucide-react';

export default function FinancialAdviceView() {
  const { 
    students, 
    updateFinancialAdvice, 
    setSelectedStudentId 
  } = useApp();

  const [selectedStuId, setSelectedStuId] = useState('STU-133'); // Default to Chalmers Sweden case
  const [currencyVal, setCurrencyVal] = useState('1'); 
  const [exchangeFrom, setExchangeFrom] = useState('EUR');
  const [exchangeTo, setExchangeTo] = useState('LKR');
  const [convertedResult, setConvertedResult] = useState<number>(335);

  const student = students.find(s => s.id === selectedStuId);

  // Country based estimates reference limits
  const livingCostEstimates: Record<string, { budget: number, currency: string }> = {
    'Sweden': { budget: 10500, currency: 'SEK/Mo' },
    'Lithuania': { budget: 550, currency: 'EUR/Mo' },
    'Australia': { budget: 2100, currency: 'AUD/Mo' },
    'Canada': { budget: 1850, currency: 'CAD/Mo' },
    'United Kingdom': { budget: 1300, currency: 'GBP/Mo' },
  };

  const rates: Record<string, number> = {
    'EUR': 335,
    'SEK': 29,
    'AUD': 204,
    'CAD': 225,
    'USD': 304,
    'LKR': 1
  };

  useEffect(() => {
    const val = parseFloat(currencyVal);
    if (!isNaN(val)) {
      const amtInLkr = val * rates[exchangeFrom];
      const targetVal = amtInLkr / rates[exchangeTo];
      setConvertedResult(Math.round(targetVal * 100) / 100);
    }
  }, [currencyVal, exchangeFrom, exchangeTo]);

  const handleAdviceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!student) return;
    const form = e.currentTarget as HTMLFormElement;
    const tfee = (form.elements.namedItem('tfee') as HTMLTextAreaElement).value;
    const inst = (form.elements.namedItem('inst') as HTMLTextAreaElement).value;
    
    updateFinancialAdvice(student.id, tfee, inst);
    alert(`Financial Advice package updated and approved for ${student.name} (${student.id})!`);
  };

  const activeCost = student ? livingCostEstimates[student.country] || { budget: 600, currency: 'EUR/Mo' } : { budget: 600, currency: 'EUR/Mo' };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold tracking-tight text-gray-901 dark:text-white flex items-center space-x-1.5">
          <Landmark className="h-6 w-6 text-sky-505 text-sky-500" />
          <span>Fiduciary Sponsoring & Student Financial Advice Console</span>
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Design tuition breakdown matrices, track sponsor liquid fund requirements, calculate currency conversions, and authorize visa proof dossiers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 text-xs">
        
        {/* Student Selector & Live Exchange Calculator */}
        <div className="lg:col-span-1 space-y-4 font-semibold">
          
          {/* Lookup Card */}
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs space-y-3">
            <h3 className="text-[10px] uppercase font-bold tracking-wider text-gray-400">1. Target Roster File</h3>
            <div className="space-y-1">
              <label className="block text-[10px] text-gray-500">Pick Student Applicant</label>
              <select
                className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-sky-500 font-medium"
                value={selectedStuId}
                onChange={(e) => setSelectedStuId(e.target.value)}
              >
                {students.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.id} - {s.name} ({s.country})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick core Currency converter */}
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs space-y-3.5">
            <h3 className="text-[10px] uppercase font-bold tracking-wider text-gray-400 flex items-center space-x-1">
              <Calculator className="h-3.5 w-3.5 text-sky-500" />
              <span>2. Exchange Rate Estimator</span>
            </h3>

            <div className="space-y-2">
              <div>
                <label className="block text-[10px] text-gray-500">Value</label>
                <input
                  type="number"
                  className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1 font-mono focus:outline-none"
                  value={currencyVal}
                  onChange={(e) => setCurrencyVal(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-gray-500">From</label>
                  <select
                    className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-1 focus:outline-none font-mono"
                    value={exchangeFrom}
                    onChange={(e) => setExchangeFrom(e.target.value)}
                  >
                    <option value="EUR">EUR (€)</option>
                    <option value="SEK">SEK (Kr)</option>
                    <option value="AUD">AUD ($)</option>
                    <option value="CAD">CAD ($)</option>
                    <option value="USD">USD ($)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-gray-500">To</label>
                  <select
                    className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-1 focus:outline-none font-mono"
                    value={exchangeTo}
                    onChange={(e) => setExchangeTo(e.target.value)}
                  >
                    <option value="LKR">LKR (Rs.)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="USD">USD ($)</option>
                  </select>
                </div>
              </div>

              <div className="bg-sky-50 dark:bg-sky-950/20 p-2.5 rounded text-center border border-sky-100 dark:border-sky-950/40">
                <span className="text-[10px] text-gray-400 block uppercase">Conversion Result</span>
                <span className="text-xs font-mono font-bold text-sky-655 text-sky-600 dark:text-sky-400">
                  {exchangeFrom} {currencyVal} = {exchangeTo} {convertedResult.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic breakdown form workspace */}
        <div className="lg:col-span-3 space-y-6">
          {student ? (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-6">
              
              {/* Profile banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b gap-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-305 px-2 py-0.5 rounded border border-sky-400/20 font-bold">
                    {student.id}
                  </span>
                  <h3 className="text-sm font-bold text-gray-990 dark:text-white mt-1.5">{student.name}</h3>
                  <p className="text-[10px] text-gray-500 font-medium">Applying: {student.program} / {student.country}</p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900 border px-3 py-2 rounded-xl text-center">
                  <span className="text-[9px] text-gray-400 block uppercase">Est. Living expenses</span>
                  <strong className="text-gray-900 dark:text-white font-mono">{activeCost.budget} {activeCost.currency}</strong>
                </div>
              </div>

              {/* Finance detail input form */}
              <form onSubmit={handleAdviceSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Left column: Tuition & Sponsor details */}
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1">Tuition Fees, Sponsors & rotational funds breakdown</label>
                      <textarea
                        name="tfee"
                        rows={11}
                        className="w-full text-[11px] font-mono leading-relaxed rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                        defaultValue={student.financialAdvice?.tuitionFeeBreakdown || `Tuition Fee: €2,800/year\nRegistration Process: LKR 35,000\nSponsorship: Uncle joint guarantee\nLiquid Savings shown: LKR 4.5M`}
                      />
                    </div>
                  </div>

                  {/* Right column: Proposed installment plan & internal comments */}
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] text-gray-400 uppercase font-bold mb-1">Proposed Tuition Installment Schedule</label>
                      <textarea
                        name="inst"
                        rows={11}
                        className="w-full text-[11px] font-mono leading-relaxed rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-3 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                        defaultValue={student.financialAdvice?.installmentPlan || `Installment 1: €1,400 (Approved release on enrollment approval)\nInstallment 2: €1,400\n\nNotes: Sponsor Commercial Bank FD verified.`}
                      />
                    </div>
                  </div>

                </div>

                <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="text-gray-450 italic text-gray-500">
                    Approved financial structures compile directly into visa application dossiers with certified seals.
                  </div>
                  <div className="flex space-x-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        alert(`Simulating Print Certified PDF Financial Report for ${student.id}...\nDownloaded certified financial report copy successfully.`);
                      }}
                      className="inline-flex items-center space-x-1.5 bg-sky-50 dark:bg-sky-950/20 text-sky-600 dark:text-sky-300 border border-sky-300/30 px-3 py-2 rounded-lg font-bold transition hover:bg-sky-500 hover:text-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Print PDF Advice Letter</span>
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold shadow transition text-xs"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>Save & Approve Advice File</span>
                    </button>
                  </div>
                </div>

              </form>

            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center bg-white rounded-2xl text-gray-400 border border-gray-200">
              Select a valid student profile to initiate advisor workspace.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
