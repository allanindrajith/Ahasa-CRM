import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import DashboardView from './components/DashboardView';
import ApplicantsView from './components/ApplicantsView';
import WorkflowKanbanView from './components/WorkflowKanbanView';
import InquiriesView from './components/InquiriesView';
import LeadsView from './components/LeadsView';
import ProgramsView from './components/ProgramsView';
import PaymentsView from './components/PaymentsView';
import FinancialAdviceView from './components/FinancialAdviceView';
import TasksView from './components/TasksView';
import ReportsView from './components/ReportsView';
import StudentProfileDrawer from './components/StudentProfileDrawer';

function CoreAppLayout() {
  const { currentView, theme } = useApp();

  const renderActiveView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'applicants':
        return <ApplicantsView />;
      case 'kanban':
        return <WorkflowKanbanView />;
      case 'inquiries':
        return <InquiriesView />;
      case 'leads':
        return <LeadsView />;
      case 'programs':
        return <ProgramsView />;
      case 'payments':
        return <PaymentsView />;
      case 'financial':
        return <FinancialAdviceView />;
      case 'tasks':
        return <TasksView />;
      case 'reports':
        return <ReportsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className={`flex h-screen overflow-hidden ${theme === 'dark' ? 'dark bg-[#121212] text-gray-100' : 'bg-[#f8fafc] text-[#212121]'}`}>
      
      {/* 1. Left Navigation panel */}
      <Sidebar />

      {/* 2. Main content area block */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top search & operational status bar */}
        <Navbar />

        {/* Dynamic viewport */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-[#f8fafc] dark:bg-[#121212]/95">
          <div className="max-w-7xl mx-auto space-y-6">
            {renderActiveView()}
          </div>
        </main>

      </div>

      {/* 3. Global click-to-open sliding detail console */}
      <StudentProfileDrawer />

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <CoreAppLayout />
    </AppProvider>
  );
}
