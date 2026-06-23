import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Plus, Filter, MessageSquare, PhoneCall, FastForward, CheckCircle, RefreshCw, AlertTriangle, Calendar, Star, X } from 'lucide-react';
import { Lead } from '../types';

export default function LeadsView() {
  const { 
    leads, 
    setLeads, 
    convertLeadToInquiry, 
    addLiveLead, 
    role 
  } = useApp();

  const [leadsSearch, setLeadsSearch] = useState('');
  const [filterQualification, setFilterQualification] = useState('All');
  const [filterIntake, setFilterIntake] = useState('All');
  
  // Convert workflow state
  const [selectedLeadForConvert, setSelectedLeadForConvert] = useState<Lead | null>(null);
  const [convertComment, setConvertComment] = useState('');

  // Whatsapp prompt template state
  const [selectedLeadForWhatsApp, setSelectedLeadForWhatsApp] = useState<Lead | null>(null);
  const [whatsAppDraft, setWhatsAppDraft] = useState('');

  // Auto detect duplicates based on Telephone / Email parameters!
  const getDuplicateCount = (lead: Lead) => {
    return leads.filter(l => l.id !== lead.id && (l.phone === lead.phone || l.email === lead.email)).length;
  };

  const filteredLeads = leads.filter(l => {
    const query = leadsSearch.toLowerCase().trim();
    const matchesSearch = !query || 
      l.name.toLowerCase().includes(query) ||
      l.phone.includes(query) ||
      l.email.toLowerCase().includes(query) ||
      l.interestedCountry.toLowerCase().includes(query);

    const matchesQual = filterQualification === 'All' || l.educationQualification.includes(filterQualification);
    const matchesIntake = filterIntake === 'All' || l.preferredIntake.includes(filterIntake);

    return matchesSearch && matchesQual && matchesIntake;
  });

  const uniqueQualifications = Array.from(new Set(leads.map(l => l.educationQualification)));
  const uniqueIntakes = Array.from(new Set(leads.map(l => l.preferredIntake)));

  const handleApplyConversion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLeadForConvert) return;

    convertLeadToInquiry(
      selectedLeadForConvert.id, 
      convertComment || 'Lead converted to inquiry status. Document checklists sent.',
      role === 'Super Admin' ? 'Super Admin' : role || 'Consultant'
    );
    
    setConvertComment('');
    setSelectedLeadForConvert(null);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header operations */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">Facebook Active Ads Intake</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Leads generated from social ads are auto-imported and assigned sequentially. Evaluate credentials and trigger conversion pipelines.
          </p>
        </div>
      </div>

      {/* Leads Metrics summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs">
          <span className="text-[10px] text-gray-500 block uppercase font-bold">Total Facebook Intake</span>
          <span className="text-2xl font-black font-mono text-gray-950 dark:text-gray-100 mt-1 block">
            {leads.length} leads
          </span>
          <span className="text-[10px] text-emerald-500 font-semibold block mt-1">
            Google Sheets synced
          </span>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs">
          <span className="text-[10px] text-gray-500 block uppercase font-bold">Awaiting Contact</span>
          <span className="text-2xl font-black font-mono text-cyan-600 mt-1 block">
            {leads.filter(l => l.status === 'New').length} pending
          </span>
          <span className="text-[10px] text-gray-400 block mt-1">
            Call list prioritized
          </span>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs">
          <span className="text-[10px] text-gray-500 block uppercase font-bold">Escalated inquiries</span>
          <span className="text-2xl font-black font-mono text-emerald-600 mt-1 block">
            {leads.filter(l => l.status === 'Converted').length} finalized
          </span>
          <span className="text-[10px] text-emerald-500 block mt-1">
            Converted & assigned
          </span>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs">
          <span className="text-[10px] text-gray-500 block uppercase font-bold">Campaign conversions</span>
          <span className="text-2xl font-black font-mono text-indigo-600 mt-1 block">
            {leads.length > 0 ? Math.round((leads.filter(l => l.status === 'Converted').length / leads.length) * 100) : 40}% ratio
          </span>
          <span className="text-[10px] text-indigo-500 block mt-1">
            Industry top margin
          </span>
        </div>
      </div>

      {/* Interactive search and facets */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Interactive lead lookup</label>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, phone contact, target country..."
              className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 pl-8 pr-3 py-1.5 text-gray-950 dark:text-white focus:outline-none"
              value={leadsSearch}
              onChange={(e) => setLeadsSearch(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Education filter</label>
          <select
            className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1.5 text-gray-950 dark:text-white focus:outline-none"
            value={filterQualification}
            onChange={(e) => setFilterQualification(e.target.value)}
          >
            <option value="All">All Qualifications</option>
            {uniqueQualifications.map(q => <option key={q} value={q}>{q}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Intake session</label>
          <select
            className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1.5 text-gray-950 dark:text-white focus:outline-none"
            value={filterIntake}
            onChange={(e) => setFilterIntake(e.target.value)}
          >
            <option value="All">All Intakes</option>
            {uniqueIntakes.map(i => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
      </div>

      {/* Leads list table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 dark:bg-gray-900 text-[10px] text-gray-500 uppercase tracking-widest font-mono border-b">
              <tr>
                <th className="py-4.5 px-6">Source Campaign</th>
                <th className="py-2.5 px-3">Lead Name</th>
                <th className="py-2.5 px-3">Primary Phone</th>
                <th className="py-2.5 px-3">Qualification</th>
                <th className="py-2.5 px-3">Preferred Intake</th>
                <th className="py-2.5 px-3">IELTS status</th>
                <th className="py-2.5 px-3">Assigned consultant</th>
                <th className="py-2.5 px-3">Integration Status</th>
                <th className="py-2.5 px-6 text-right">CRM Conversion Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-105 dark:divide-gray-850 divide-y font-semibold text-gray-900 dark:text-gray-100">
              {filteredLeads.map((lead) => {
                const dupCount = getDuplicateCount(lead);
                return (
                  <tr key={lead.id} className={`hover:bg-gray-50/50 dark:hover:bg-gray-950/40 ${dupCount > 0 ? 'bg-amber-500/5' : ''}`}>
                    
                    {/* Campaign ad source */}
                    <td className="py-4 px-6 text-slate-500">
                      <div className="font-bold text-gray-900 dark:text-white font-mono text-[10px]">{lead.whichAd || 'General Ad'}</div>
                      <span className="text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-800 px-1 py-0.2 rounded font-mono font-bold font-semibold uppercase">{lead.platform}</span>
                    </td>

                    {/* Name */}
                    <td className="py-4 px-3">
                      <div className="font-bold text-gray-950 dark:text-gray-100">{lead.name}</div>
                      <span className="text-[10px] text-gray-450 font-mono text-gray-400 truncate max-w-[150px] inline-block">{lead.email}</span>
                      
                      {/* Warning on duplicate phone inputs from social networks */}
                      {dupCount > 0 && (
                        <span className="flex items-center space-x-0.5 text-amber-500 text-[9px] font-bold mt-1 uppercase">
                          <AlertTriangle className="h-2.5 w-2.5 inline shrink-0" />
                          <span>Duplicate warn ({dupCount} matches)</span>
                        </span>
                      )}
                    </td>

                    {/* Telephone */}
                    <td className="py-4 px-3 font-mono text-slate-900 dark:text-slate-150">{lead.phone}</td>

                    {/* Qualification */}
                    <td className="py-4 px-3">{lead.educationQualification}</td>

                    {/* Target Intake */}
                    <td className="py-4 px-3 truncate max-w-[120px] font-mono">{lead.preferredIntake}</td>

                    {/* IELTS */}
                    <td className="py-2 px-3">
                      <span className="inline-block bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-gray-300 font-bold font-mono px-1.5 py-0.2 rounded text-[10px]">
                        {lead.ieltsStatus}
                      </span>
                    </td>

                    {/* Consultant */}
                    <td className="py-4 px-3 italic text-gray-600 dark:text-gray-400">{lead.assignedConsultant}</td>

                    {/* Status */}
                    <td className="py-4 px-3">
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        lead.status === 'Converted' ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800' :
                        lead.status === 'New' ? 'bg-cyan-100 dark:bg-cyan-950/45 text-cyan-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {lead.status}
                      </span>
                    </td>

                    {/* Direct Escalate */}
                    <td className="py-2.5 px-6 text-right">
                      <div className="flex items-center justify-end space-x-1.5">
                        <button
                          onClick={() => {
                            setSelectedLeadForWhatsApp(lead);
                            setWhatsAppDraft(`*AHASA Consultancy Study Abroad Path* \n\nHello Mr/Ms ${lead.name},\nWe noticed your inquiry regarding studying in *${lead.interestedCountry}* in our ${lead.preferredIntake} campaign. We've assigned specialized officer *${lead.assignedConsultant}* to assist. Are you free for a call today?`);
                          }}
                          className="bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-500 text-emerald-600 hover:text-white p-1.5 rounded transition"
                          title="Generate instant WhatsApp Follow-up message"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                        </button>
                        
                        {lead.status !== 'Converted' && (
                          <button
                            onClick={() => {
                              setSelectedLeadForConvert(lead);
                              setConvertComment(`Lead spoke with consultant ${lead.assignedConsultant}. Validated targets and academic scores. Escalating model.`);
                            }}
                            className="bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-305 hover:bg-sky-505 hover:bg-sky-500 hover:text-white px-2 py-1 rounded text-[11px] font-semibold transition inline-flex items-center space-x-1.5"
                          >
                            <FastForward className="h-3 w-3" />
                            <span>Escalate Inquiry</span>
                          </button>
                        )}
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* WHATSAPP DIALOG CHANCE DRAWER */}
      {selectedLeadForWhatsApp && (
        <div className="fixed inset-0 z-50 overflow-y-auto font-sans">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedLeadForWhatsApp(null)} />

          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-2xl border border-gray-150 dark:border-gray-800 space-y-4">
              
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-sm font-bold uppercase text-gray-900 dark:text-white">
                  Compose Quick WhatsApp message
                </h3>
                <button onClick={() => setSelectedLeadForWhatsApp(null)} className="text-gray-400 hover:text-gray-600">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3.5 text-xs">
                <p className="text-gray-455 text-gray-500">
                  Pre-filled customized campaign template based on social qualifications. Copied straight into active browser WhatsApp nodes.
                </p>

                <div className="bg-gray-100 dark:bg-gray-950 p-3 rounded-lg font-mono">
                  <span className="block text-gray-400 text-[10px]">RECIPIENT CONTACT:</span>
                  <strong className="text-gray-900 dark:text-gray-100">{selectedLeadForWhatsApp.phone} (WhatsApp Direct Status)</strong>
                </div>

                <div>
                  <label className="block text-gray-400 text-[10px] uppercase font-bold mb-1">Message Body</label>
                  <textarea
                    rows={6}
                    className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-2.5 text-gray-950 dark:text-white focus:outline-none font-mono"
                    value={whatsAppDraft}
                    onChange={(e) => setWhatsAppDraft(e.target.value)}
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-2 border-t">
                  <button
                    onClick={() => setSelectedLeadForWhatsApp(null)}
                    className="border px-4 py-2 rounded-lg text-gray-505 text-gray-500 hover:bg-gray-50 font-bold"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      alert(`Successfully dispatched simulated follow-up WhatsApp message.\nDraft text: "${whatsAppDraft}"`);
                      setSelectedLeadForWhatsApp(null);
                    }}
                    className="bg-emerald-500 text-white font-bold px-4 py-2 rounded-lg hover:bg-emerald-600 shadow"
                  >
                    Dispatch Template
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* LEAD-TO-INQUIRY CRM CONVERT DIALOG BOX */}
      {selectedLeadForConvert && (
        <div className="fixed inset-0 z-50 overflow-y-auto font-sans">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedLeadForConvert(null)} />

          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-2xl border border-gray-150 dark:border-gray-800 space-y-4">
              
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-sm font-bold uppercase text-gray-900 dark:text-white flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5 text-sky-505 text-sky-500" />
                  <span>Interactive Escalate Lead Inquiry</span>
                </h3>
                <button onClick={() => setSelectedLeadForConvert(null)} className="text-gray-400">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleApplyConversion} className="space-y-4 text-xs">
                <p className="text-gray-550 italic text-gray-500">
                  Escalating this Facebook lead promotes them automatically onto the global student directory as an active Inquiry, generating a permanent client file record.
                </p>

                <div className="space-y-2">
                  <p>Client Name: <strong className="text-gray-900 dark:text-white">{selectedLeadForConvert.name}</strong></p>
                  <p>Interested Area: <strong className="text-sky-505 text-sky-500">{selectedLeadForConvert.interestedCountry}</strong></p>
                  <p>Ad Campaign: <span>{selectedLeadForConvert.whichAd}</span></p>
                </div>

                <div>
                  <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Consultation Call Remarks</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 p-2.5 text-gray-950 dark:text-white"
                    placeholder="Specify target curriculum requirements agreed during phone sessions."
                    value={convertComment}
                    onChange={(e) => setConvertComment(e.target.value)}
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-3 border-t">
                  <button
                    type="button"
                    onClick={() => setSelectedLeadForConvert(null)}
                    className="border px-4 py-2 rounded-lg text-gray-505 hover:bg-gray-50 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-sky-505 bg-sky-500 text-white font-bold px-5 py-2 rounded-lg hover:bg-sky-600 shadow"
                  >
                    Confirm Inquiry Escalation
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
