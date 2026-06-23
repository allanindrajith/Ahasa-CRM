import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Student } from '../types';
import { ChevronRight, Clipboard, MessageSquare, Paperclip, Calendar, Globe, Briefcase, Sparkles, User, RefreshCw } from 'lucide-react';

export default function WorkflowKanbanView() {
  const { 
    students, 
    updateStudentStage, 
    setSelectedStudentId 
  } = useApp();

  const stagesList: Student['stage'][] = [
    'Lead Received', 'Inquiry', 'Consultation Completed', 'Documents Pending',
    'Documents Submitted', 'University Applied', 'Offer Letter Received',
    'Tuition Paid', 'Visa Applied', 'Visa Approved', 'Flight Booked', 'Completed'
  ];

  // Visual filter for target countries inside Kanban workspace
  const [kanbanCountry, setKanbanCountry] = useState('All');

  const filteredStudents = students.filter(s => kanbanCountry === 'All' || s.country === kanbanCountry);

  const getStudentsInStage = (stage: Student['stage']) => {
    return filteredStudents.filter(s => s.stage === stage);
  };

  const handleQuickAdvance = (studentId: string, currentStage: Student['stage']) => {
    const curIdx = stagesList.indexOf(currentStage);
    if (curIdx < stagesList.length - 1) {
      const nextStage = stagesList[curIdx + 1];
      const commentInput = prompt(`Update Stage for ${studentId} from "${currentStage}" to "${nextStage}". Add comment text:`);
      if (commentInput !== null) {
        updateStudentStage(studentId, nextStage, commentInput);
      }
    }
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header operations */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center space-x-1">
            <Clipboard className="h-6 w-6 text-sky-505 text-sky-500" />
            <span>Admissions & Visa Stage Kanban Board</span>
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Visualize applicant progress across continuous cycles. Click any pipeline profile card to access documents, OCR scans, and financial details.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <label className="text-xs font-semibold text-gray-505 text-gray-500 uppercase">Country:</label>
          <select
            className="text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-1.5 text-gray-905 dark:text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
            value={kanbanCountry}
            onChange={(e) => setKanbanCountry(e.target.value)}
          >
            <option value="All">All Countries (Lithuania/Sweden)</option>
            <option value="Lithuania">Lithuania</option>
            <option value="Sweden">Sweden</option>
            <option value="Australia">Australia</option>
            <option value="Canada">Canada</option>
          </select>
        </div>
      </div>

      {/* Horizontal scrolling Kanban lane pipeline */}
      <div className="flex space-x-4 overflow-x-auto pb-6 pt-1">
        
        {stagesList.map((stage) => {
          const stageStudents = getStudentsInStage(stage);
          return (
            <div 
              key={stage} 
              className="w-72 flex-none bg-gray-50 dark:bg-gray-900 p-4 rounded-xl border border-gray-200/50 dark:border-gray-800 flex flex-col max-h-[600px]"
            >
              
              {/* Lane Header */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-200/60 dark:border-gray-800 mb-3 shrink-0">
                <div className="space-y-0.5">
                  <h3 className="text-xs font-bold text-gray-900 dark:text-white truncate max-w-[170px]" title={stage}>
                    {stage}
                  </h3>
                  <span className="text-[10px] text-gray-400 font-mono font-bold block">{stageStudents.length} Applicants</span>
                </div>
                <span className="px-2 py-0.5 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[10px] font-mono rounded font-bold">
                  {stagesList.indexOf(stage) + 1}/12
                </span>
              </div>

              {/* Roster Cards List */}
              <div className="space-y-3 overflow-y-auto flex-1 pr-1.5 scrollbar-thin">
                {stageStudents.length === 0 ? (
                  <div className="py-12 text-center text-[10px] text-gray-400 italic">No students in this phase.</div>
                ) : (
                  stageStudents.map((stud) => (
                    <div 
                      key={stud.id}
                      className="bg-white dark:bg-gray-800 p-3.5 rounded-lg border border-gray-100 dark:border-gray-750 shadow-xs hover:shadow transition-shadow group relative cursor-pointer"
                      onClick={() => setSelectedStudentId(stud.id)}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[9px] bg-sky-50 dark:bg-sky-950/25 text-sky-600 dark:text-sky-300 px-1.5 py-0.2 rounded font-mono font-bold tracking-wider">
                          {stud.id}
                        </span>
                        <span className="text-[9px] text-gray-400 font-mono italic">
                          {stud.country}
                        </span>
                      </div>

                      <h4 className="font-bold text-xs text-gray-950 dark:text-gray-100 group-hover:text-sky-555 transition">
                        {stud.name}
                      </h4>

                      <p className="text-[10px] text-gray-500 truncate mt-1">{stud.program}</p>

                      <div className="border-t border-gray-100 dark:border-gray-750/30 pt-2.5 mt-2.5 flex items-center justify-between text-[10px] text-gray-400">
                        <div className="flex items-center space-x-2">
                          <span className="flex items-center space-x-0.5" title="Call notes registered">
                            <MessageSquare className="h-3 w-3 inline text-gray-400" />
                            <span>{stud.comments.length}</span>
                          </span>
                          <span className="flex items-center space-x-0.5" title="Attached documents count">
                            <Paperclip className="h-3 w-3 inline text-gray-400" />
                            <span>{stud.documents.length}</span>
                          </span>
                        </div>

                        {/* Quick Promoted command link */}
                        {stagesList.indexOf(stage) < stagesList.length - 1 && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleQuickAdvance(stud.id, stud.stage);
                            }}
                            className="bg-slate-100 hover:bg-sky-500 hover:text-white dark:bg-slate-800 text-slate-700 dark:text-gray-300 p-1 rounded transition opacity-0 group-hover:opacity-100 duration-150 shrink-0"
                            title="Promote directly to next phase"
                          >
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>

                    </div>
                  ))
                )}
              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}
