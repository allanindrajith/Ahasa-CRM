import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, DollarSign, Upload, FileText, Download, Check, Clock, Plus, Trash, UserCheck, AlertTriangle } from 'lucide-react';
import { PaymentEntry } from '../types';

export default function PaymentsView() {
  const { 
    students, 
    updatePaymentStatus, 
    addPaymentProof, 
    role 
  } = useApp();

  const [paymentSearch, setPaymentSearch] = useState('');
  
  // Quick payment logger state
  const [stuId, setStuId] = useState('');
  const [payAmount, setPayAmount] = useState('');
  const [payPurpose, setPayPurpose] = useState<PaymentEntry['purpose']>('Registration Fee');
  const [payMethod, setPayMethod] = useState<PaymentEntry['paymentMethod']>('Online Transfer');
  
  // Selection receipt popup state
  const [selectedReceipt, setSelectedReceipt] = useState<PaymentEntry | null>(null);

  // Gather ALL payments from students
  const allPayments: PaymentEntry[] = students.flatMap(s => s.payments || []);

  const filteredPayments = allPayments.filter(p => {
    const query = paymentSearch.toLowerCase().trim();
    if (!query) return true;
    return (
      p.studentId.toLowerCase().includes(query) ||
      p.studentName.toLowerCase().includes(query) ||
      p.id.toLowerCase().includes(query) ||
      p.purpose.toLowerCase().includes(query)
    );
  });

  const handleCreatePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find(s => s.id.toUpperCase().trim() === stuId.toUpperCase().trim());
    if (!student) {
      alert(`Error: Student ID "${stuId}" not found in database roster! Please verify ID (e.g. STU-587)`);
      return;
    }
    const amount = parseFloat(payAmount);
    if (isNaN(amount) || amount <= 0) return;

    addPaymentProof(student.id, amount, payPurpose, payMethod);
    setStuId('');
    setPayAmount('');
    alert(`Payment proof added successfully for ${student.name} (${student.id}) under ${payPurpose}!`);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center space-x-1">
            <DollarSign className="h-6 w-6 text-emerald-500" />
            <span>Accounts Division Payments Ledger</span>
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Lookup transactions by Student ID, inspect payment histories, upload proofs, generate dynamic receipt invoices, and verify bank drafts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Registration Proof Uploader Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-xs space-y-4 h-fit">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-950 dark:text-gray-100 flex items-center space-x-1.5 pb-2 border-b">
              <Upload className="h-4 w-4 text-emerald-500" />
              <span>Record Billing Voucher</span>
            </h3>

            <form onSubmit={handleCreatePaymentSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Student ID (Required Priority)</label>
                <input
                  type="text"
                  className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 text-gray-950 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500 font-mono"
                  placeholder="e.g. STU-587"
                  value={stuId}
                  onChange={(e) => setStuId(e.target.value)}
                  required
                />
                <span className="text-[9px] text-gray-400 mt-1 block">Roster lookup will fetch matching Student ID parameters instantly.</span>
              </div>

              <div>
                <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Billing Amount (LKR)</label>
                <input
                  type="number"
                  className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 text-gray-950 dark:text-white font-mono focus:outline-none"
                  placeholder="e.g. 35000"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Fiduciary Purpose</label>
                <select
                  className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 py-1.5 text-gray-950 dark:text-white focus:outline-none"
                  value={payPurpose}
                  onChange={(e: any) => setPayPurpose(e.target.value)}
                >
                  <option value="Registration Fee">Registration Fee</option>
                  <option value="University Application Fee">University Application Fee (VGTU/MRU)</option>
                  <option value="Tuition Installment">Tuition Installment (Euros/SEK)</option>
                  <option value="Visa Service Charge">Visa Service Charge</option>
                  <option value="Refund">Refund processing</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Transaction Route</label>
                <select
                  className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2.5 py-1.5 text-gray-950 dark:text-white focus:outline-none"
                  value={payMethod}
                  onChange={(e: any) => setPayMethod(e.target.value)}
                >
                  <option value="Online Transfer">Online Core Bank Transfer</option>
                  <option value="Card Payment">Debit / Credit Card Node</option>
                  <option value="HNB Bank Deposit">HNB Cash Deposit Slip</option>
                  <option value="Bank Draft">Commercial Bank Draft</option>
                  <option value="Cash">Cash at Counter</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={!stuId || !payAmount}
                className="w-full py-2 bg-emerald-500 text-white hover:bg-emerald-600 font-bold rounded shadow transition text-xs flex items-center justify-center space-x-1"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Log Billing Proof</span>
              </button>
            </form>
          </div>
        </div>

        {/* Payments Data Table */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Search bar prioritization search by Student ID */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Primary lookup prioritizes Student ID (e.g. STU-587), name, invoice ID or payment purpose..."
              className="w-full text-xs font-semibold rounded-xl border border-gray-200 dark:border-gray-850 bg-white dark:bg-gray-800 pl-11 pr-4 py-2.5 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500 shadow-xs"
              value={paymentSearch}
              onChange={(e) => setPaymentSearch(e.target.value)}
            />
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 dark:bg-gray-900 text-[10px] text-gray-500 uppercase tracking-widest font-mono border-b dark:border-gray-800">
                  <tr>
                    <th className="py-4.5 px-6">Payment Invoice ID</th>
                    <th className="py-2.5 px-3">Student Roster ID</th>
                    <th className="py-2.5 px-3">Student Name</th>
                    <th className="py-2.5 px-3">Fiduciary Goal</th>
                    <th className="py-2.5 px-3">Amount (LKR)</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-right">Verification Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-105 dark:divide-gray-800 divide-y font-semibold text-gray-900 dark:text-gray-100">
                  {filteredPayments.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-xs text-gray-400 italic">
                        No financial audits match the query or Student ID.
                      </td>
                    </tr>
                  ) : (
                    filteredPayments.map((p) => (
                      <tr key={p.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-950/40">
                        
                        {/* Invoice */}
                        <td className="py-4 px-6 font-mono text-slate-500">{p.id}</td>

                        {/* Student ID */}
                        <td className="py-4 px-3">
                          <span className="bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-400 font-mono px-2 py-0.5 rounded border border-sky-400/10 font-bold">
                            {p.studentId}
                          </span>
                        </td>

                        {/* Student Name */}
                        <td className="py-4 px-3 font-bold">{p.studentName}</td>

                        {/* Purpose & Method */}
                        <td className="py-4 px-3">
                          <span className="block font-bold text-gray-900 dark:text-white">{p.purpose}</span>
                          <span className="text-[10px] text-gray-500 font-mono font-medium block">{p.paymentMethod}</span>
                        </td>

                        {/* Amount */}
                        <td className="py-4 px-3 font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                          LKR {p.amount.toLocaleString()}
                        </td>

                        {/* Status */}
                        <td className="py-4 px-3">
                          <span className={`inline-block py-0.5 px-2 rounded text-[10px] font-bold font-mono ${
                            p.status === 'Paid' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300' :
                            p.status === 'Refunded' ? 'bg-slate-100 text-slate-800 dark:bg-slate-755' :
                            p.status === 'Pending' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40' :
                            'bg-rose-100 text-rose-800'
                          }`}>
                            {p.status}
                          </span>
                        </td>

                        {/* Dynamic actions */}
                        <td className="py-2.5 px-3 text-right">
                          <div className="flex items-center justify-end space-x-1">
                            <button
                              onClick={() => setSelectedReceipt(p)}
                              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-900 rounded text-gray-500 hover:text-sky-555 text-sky-500 font-bold"
                              title="Render Audit Print Voucher"
                            >
                              <FileText className="h-4 w-4" />
                            </button>
                            
                            {p.status === 'Pending' && (role === 'Super Admin' || role === 'Finance Staff') && (
                              <>
                                <button
                                  onClick={() => updatePaymentStatus(p.id, 'Paid')}
                                  className="p-1 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded text-emerald-500"
                                  title="Approve & Clear Ledger"
                                >
                                  <Check className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => updatePaymentStatus(p.id, 'Refunded')}
                                  className="p-1 hover:bg-rose-50 rounded text-rose-500"
                                  title="Flag Overdue / Refund"
                                >
                                  <AlertTriangle className="h-4 w-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>

                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

      {/* DETAILED COMMERCIAL RECEIPT / INVOICE HTML OVERLAY */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 overflow-y-auto font-sans">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedReceipt(null)} />

          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="relative w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl space-y-6 text-gray-900 border border-gray-150">
              
              {/* Receipt Header */}
              <div className="flex justify-between items-start border-b pb-4">
                <div className="space-y-1">
                  <h3 className="text-sm uppercase tracking-widest font-black text-gray-500">AHASA Consultancies Ltd.</h3>
                  <p className="text-[10px] text-gray-400">Headquarters, Colombo, Sri Lanka</p>
                  <p className="text-[10px] text-gray-400">Hotline: +94 77 441 6638</p>
                </div>
                <div className="text-right">
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full uppercase">
                    OFFICIAL RECEIPTS
                  </span>
                  <p className="text-[10px] text-gray-400 mt-2 font-mono">Invoice Date: {new Date(selectedReceipt.createdDate).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Invoice breakdown body */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 text-xs">
                  <div>
                    <span className="text-gray-450 uppercase block text-[9px] font-bold">Billed Applicant:</span>
                    <strong className="text-gray-900">{selectedReceipt.studentName}</strong>
                    <span className="text-sky-600 block font-mono">({selectedReceipt.studentId})</span>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-450 uppercase block text-[9px] font-bold">Billed Ledger ID:</span>
                    <strong className="text-gray-900 font-mono text-xs">{selectedReceipt.id}</strong>
                  </div>
                </div>

                <div className="border bg-slate-50 p-4 rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between font-bold">
                    <span>Fiduciary Service Goal</span>
                    <span>Total Amount</span>
                  </div>
                  <div className="flex justify-between pt-1 border-t text-gray-700">
                    <span>{selectedReceipt.purpose}</span>
                    <span className="font-mono">LKR {selectedReceipt.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-1 text-gray-500 italic text-[11px]">
                    <span>Transaction Route: {selectedReceipt.paymentMethod}</span>
                    <span>Status: {selectedReceipt.status}</span>
                  </div>
                </div>

                <div className="p-3 bg-amber-50 rounded-lg text-[10px] text-amber-800 dark:text-amber-900 leading-relaxed">
                  Thank you for registering. All currency exchanges are updated in core LKR value immediately. Bank drafts require clearance logs of 48 business hours.
                </div>
              </div>

              {/* Receipt controller actions */}
              <div className="flex justify-between items-center pt-4 border-t gap-3">
                <p className="text-[10px] text-gray-450 italic">
                  Digital stamp copy. System ID verified.
                </p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      alert('Simulating PDF generation...\nSuccessfully downloaded client transaction audit receipt.');
                      setSelectedReceipt(null);
                    }}
                    className="flex items-center space-x-1.5 bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs px-4 py-2 rounded-lg transition"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Receipt</span>
                  </button>
                  <button
                    onClick={() => setSelectedReceipt(null)}
                    className="border px-4 py-2 rounded-lg text-xs font-bold text-gray-500 hover:bg-gray-50"
                  >
                    Close
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
