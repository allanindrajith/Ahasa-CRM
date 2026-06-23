import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CheckSquare, Square, Plus, Trash, AlertTriangle, Calendar, Users, Filter, CheckCircle, X } from 'lucide-react';
import { Task } from '../types';

export default function TasksView() {
  const { 
    tasks, 
    setTasks, 
    addNewTask, 
    toggleTaskStatus, 
    students 
  } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activePriority, setActivePriority] = useState<string>('All');

  // Task creation state
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskCat, setTaskCat] = useState<Task['category']>('Consultant follow-up');
  const [taskPriority, setTaskPriority] = useState<Task['priority']>('Medium');
  const [taskAssigned, setTaskAssigned] = useState('Viraj');
  const [taskDeadline, setTaskDeadline] = useState('');
  const [taskStudentId, setTaskStudentId] = useState('');

  const filteredTasks = tasks.filter(t => {
    const matchesCat = activeCategory === 'All' || t.category === activeCategory;
    const matchesPriority = activePriority === 'All' || t.priority === activePriority;
    return matchesCat && matchesPriority;
  });

  const categoriesList: Task['category'][] = [
    'Admissions', 'Finance', 'Consultant follow-up', 'Digital media', 'Documentation'
  ];

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle) return;

    // Optional student validation
    if (taskStudentId) {
      const studentExists = students.some(s => s.id.toUpperCase() === taskStudentId.toUpperCase());
      if (!studentExists) {
        alert(`Error: Student ID "${taskStudentId}" is invalid. Please verify ID format (e.g. STU-587)`);
        return;
      }
    }

    addNewTask({
      title: taskTitle,
      category: taskCat,
      priority: taskPriority,
      status: 'Pending',
      deadline: taskDeadline || new Date(Date.now() + 4*24*60*60*1000).toISOString().split('T')[0],
      assignedTo: taskAssigned,
      studentId: taskStudentId || undefined
    });

    setTaskTitle('');
    setTaskStudentId('');
    setShowTaskForm(false);
  };

  const handleDeleteTask = (id: string) => {
    if (confirm('Delete task permanently?')) {
      setTasks(tasks.filter(t => t.id !== id));
    }
  };

  return (
    <div className="space-y-6 font-sans text-xs font-semibold">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-901 dark:text-white flex items-center space-x-1.5 font-sans">
            <CheckCircle className="h-6 w-6 text-indigo-500" />
            <span>Operational Tasks Checklist</span>
          </h1>
          <p className="text-xs text-gray-450 mt-0.5">
            Coordinate Admissions timelines, document reviews, marketing campaign materials, and finance verifications.
          </p>
        </div>

        <button
          onClick={() => setShowTaskForm(true)}
          className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold px-4 py-2 rounded-lg transition shadow flex items-center space-x-1 shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>Create Task Row</span>
        </button>
      </div>

      {/* Task Filters */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveCategory('All')}
            className={`px-3 py-1.5 rounded-full border transition ${
              activeCategory === 'All' ? 'bg-indigo-500 text-white border-indigo-600 font-bold' : 'hover:bg-gray-50'
            }`}
          >
            Show All ({tasks.length})
          </button>
          {categoriesList.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full border text-[11px] font-semibold transition ${
                activeCategory === cat ? 'bg-indigo-500 text-white border-indigo-600 font-bold' : 'hover:bg-gray-50 bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-sans">Priority:</span>
          <select
            className="rounded border border-gray-300 dark:border-gray-755 bg-white dark:bg-gray-900 px-2 py-1"
            value={activePriority}
            onChange={(e) => setActivePriority(e.target.value)}
          >
            <option value="All">All Levels</option>
            <option value="High">High Urgency</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Tasks checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Column: Tasks Board and Checklist */}
        <div className="md:col-span-2 space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="bg-white p-12 text-center text-gray-400 italic rounded-xl border border-gray-200">
              No tasks currently registered under selected criteria checklist.
            </div>
          ) : (
            filteredTasks.map((tsk) => {
              const isComp = tsk.status === 'Completed';
              return (
                <div 
                  key={tsk.id} 
                  className={`bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-750 shadow-xs flex items-start justify-between gap-4 transition ${
                    isComp ? 'opacity-60 bg-gray-50/50' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <button 
                      onClick={() => toggleTaskStatus(tsk.id)}
                      className="text-gray-400 hover:text-indigo-500 mt-0.5"
                    >
                      {isComp ? (
                        <CheckSquare className="h-5 w-5 text-indigo-500 shrink-0" />
                      ) : (
                        <Square className="h-5 w-5 shrink-0" />
                      )}
                    </button>

                    <div className="space-y-1">
                      <h4 className={`font-bold text-xs leading-snug text-gray-900 dark:text-white ${
                        isComp ? 'line-through text-gray-500' : ''
                      }`}>
                        {tsk.title}
                      </h4>
                      
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span className="bg-slate-100 dark:bg-slate-800 text-slate-805 text-[9px] px-1.5 rounded font-mono uppercase font-bold">
                          {tsk.category}
                        </span>
                        
                        {tsk.studentId && (
                          <span className="font-mono text-[9px] text-sky-505 text-sky-500 font-bold bg-sky-50 px-1.5 rounded">
                            ID: {tsk.studentId}
                          </span>
                        )}

                        <span className={`text-[9px] font-bold px-2 rounded-full uppercase ${
                          tsk.priority === 'High' ? 'bg-rose-100 text-rose-800' : 'bg-gray-100 text-gray-655'
                        }`}>
                          {tsk.priority} Priority
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right space-y-1 shrink-0">
                    <span className="text-[10px] text-gray-400 font-mono block">Deadline: {tsk.deadline}</span>
                    <span className="text-[10px] text-gray-505 text-gray-500 block">Staff User: {tsk.assignedTo}</span>
                    <button
                      onClick={() => handleDeleteTask(tsk.id)}
                      className="hover:text-rose-500 text-gray-400 transition"
                      title="Delete checklist item"
                    >
                      <Trash className="h-3.5 w-3.5 mt-2 ml-auto" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Column: Active Statistics */}
        <div className="md:col-span-1 space-y-4 font-semibold">
          <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-800 shadow-xs space-y-4">
            <h3 className="text-xs uppercase tracking-wider text-gray-950 dark:text-gray-100 pb-2 border-b">
              Operational KPIs
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-550 text-gray-500">Completed Operations</span>
                <strong className="text-gray-901 dark:text-white font-mono">
                  {tasks.filter(t => t.status === 'Completed').length} / {tasks.length}
                </strong>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-705 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-500 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${(tasks.filter(t => t.status === 'Completed').length / tasks.length) * 100}%` }}
                />
              </div>

              <div className="border-t pt-3 space-y-2">
                <span className="text-[10px] text-gray-400 block uppercase">Departmental Backlogs</span>
                
                <div className="flex justify-between">
                  <span>Admissions Desk:</span>
                  <span className="font-mono font-bold text-gray-700">{tasks.filter(t => t.category === 'Admissions').length} files</span>
                </div>
                <div className="flex justify-between">
                  <span>Accounts desk:</span>
                  <span className="font-mono font-bold text-gray-700">{tasks.filter(t => t.category === 'Finance').length} items</span>
                </div>
                <div className="flex justify-between">
                  <span>Ad campaign team:</span>
                  <span className="font-mono font-bold text-gray-700">{tasks.filter(t => t.category === 'Digital media').length} tasks</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* CREATE NEW TASK MODAL DRAWER */}
      {showTaskForm && (
        <div className="fixed inset-0 z-50 overflow-y-auto font-sans">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowTaskForm(false)} />

          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 p-6 shadow-2xl border border-gray-150 dark:border-gray-800 space-y-4">
              
              <div className="flex items-center justify-between border-b pb-3">
                <h3 className="text-sm font-bold uppercase text-gray-900 dark:text-white">
                  Add Operational Task Row
                </h3>
                <button onClick={() => setShowTaskForm(false)} className="text-gray-400">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleCreateTask} className="space-y-4 text-xs">
                
                <div>
                  <label className="block text-gray-500 mb-1 font-bold">Action Statement</label>
                  <input
                    type="text"
                    required
                    className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-gray-950 dark:text-white"
                    placeholder="e.g. Schedule urgent Swedesh visa checklist orientation call"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-500 mb-1 font-bold">Category Group</label>
                    <select
                      className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1.5 text-gray-950"
                      value={taskCat}
                      onChange={(e: any) => setTaskCat(e.target.value)}
                    >
                      <option value="Consultant follow-up">Consultant follow-up</option>
                      <option value="Admissions">Admissions Board</option>
                      <option value="Finance">Finance Desk</option>
                      <option value="Digital media">Digital Marketing Ads</option>
                      <option value="Documentation">Document Courier Checklist</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-500 mb-1 font-bold">Urgency Priority</label>
                    <select
                      className="w-full text-xs rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-2 py-1.5 text-gray-950"
                      value={taskPriority}
                      onChange={(e: any) => setTaskPriority(e.target.value)}
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium Priority</option>
                      <option value="High">High Urgency</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-500 mb-1 font-bold">Responsible Officer</label>
                    <input
                      type="text"
                      className="w-full text-xs rounded border border-gray-300 px-3 py-2 bg-white dark:bg-gray-900 dark:border-gray-700"
                      value={taskAssigned}
                      onChange={(e) => setTaskAssigned(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-gray-500 mb-1 font-bold">Target Date</label>
                    <input
                      type="date"
                      className="w-full text-xs rounded border border-gray-300 px-3 py-2 bg-white dark:bg-gray-900 dark:border-gray-700"
                      value={taskDeadline}
                      onChange={(e) => setTaskDeadline(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-500 mb-1 font-bold">Bind to Student ID (Optional Priority)</label>
                  <input
                    type="text"
                    className="w-full text-xs rounded border border-gray-300 px-3 py-2 bg-white dark:bg-gray-900 dark:border-gray-700 uppercase font-mono"
                    placeholder="e.g. STU-587"
                    value={taskStudentId}
                    onChange={(e) => setTaskStudentId(e.target.value)}
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-3 border-t">
                  <button
                    type="button"
                    onClick={() => setShowTaskForm(false)}
                    className="border px-4 py-2 rounded-lg text-gray-655 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-505 bg-indigo-500 text-white font-bold px-5 py-2 rounded-lg hover:bg-indigo-600 shadow"
                  >
                    Confirm Task Creation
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
