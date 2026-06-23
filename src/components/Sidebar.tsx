import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Building, LayoutDashboard, FolderKanban, Users, PhoneCall, DollarSign, 
  GraduationCap, ClipboardCheck, TrendingUp, Shield, Sun, Moon, LogOut 
} from 'lucide-react';
import { Role } from '../types';

export default function Sidebar() {
  const { 
    currentView, 
    setCurrentView, 
    role, 
    setRole, 
    theme, 
    setTheme 
  } = useApp();

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Super Admin', 'Consultant'] },
    { id: 'applicants', label: 'Applicants', icon: Users, roles: ['Super Admin', 'Consultant', 'Admissions Officer'] },
    { id: 'kanban', label: 'Pipeline Board', icon: FolderKanban, roles: ['Super Admin', 'Consultant', 'Admissions Officer'] },
    { id: 'inquiries', label: 'Inquiries', icon: PhoneCall, roles: ['Super Admin', 'Consultant'] },
    { id: 'leads', label: 'FB Leads', icon: ClipboardCheck, roles: ['Super Admin', 'Consultant'] },
    { id: 'programs', label: 'Smart Search', icon: GraduationCap, roles: ['Super Admin', 'Consultant', 'Admissions Officer'] },
    { id: 'payments', label: 'Payments', icon: DollarSign, roles: ['Super Admin', 'Finance Staff'] },
    { id: 'financial', label: 'Finance Advice', icon: Building, roles: ['Super Admin', 'Finance Staff'] },
    { id: 'tasks', label: 'Staff Tasks', icon: ClipboardCheck, roles: ['Super Admin', 'Consultant', 'Admissions Officer', 'Finance Staff'] },
    { id: 'reports', label: 'Audit Reports', icon: TrendingUp, roles: ['Super Admin'] },
  ];

  // Filters items that are allowed for current selected Role permissions
  const allowedItems = navigationItems.filter(item => item.roles.includes(role));

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextRole = e.target.value as Role;
    setRole(nextRole);
    
    // Safety check: if currentView is not allowed on newly switched role, direct them back to staff tasks
    if (nextRole === 'Finance Staff') {
      setCurrentView('payments');
    } else if (nextRole === 'Admissions Officer') {
      setCurrentView('applicants');
    } else {
      setCurrentView('dashboard');
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <aside id="sidebar-panel" className="w-64 bg-[#212121] border-r border-[#2e2e2e] text-gray-300 flex flex-col h-screen font-sans shrink-0">
      
      {/* Brand logo */}
      <div className="p-6 border-b border-[#2e2e2e] flex items-center space-x-2.5 shrink-0">
        <div className="w-8 h-8 bg-[#48CAE4] rounded-lg flex items-center justify-center font-bold text-black border border-white/20 select-none">
          <GraduationCap className="h-4.5 w-4.5 text-black" />
        </div>
        <div>
          <h2 className="text-base font-extrabold tracking-tight text-white leading-none">
            AHASA <span className="text-[#48CAE4] font-black">CRM</span>
          </h2>
          <span className="text-[9px] text-[#48CAE4]/80 uppercase tracking-widest font-bold font-mono">Operations Suite</span>
        </div>
      </div>

      {/* Role Picker Authorization mimic */}
      <div className="px-5 py-4 border-b border-[#2e2e2e] shrink-0 space-y-1.5">
        <label className="text-[9px] text-gray-400 uppercase tracking-widest font-black flex items-center space-x-1">
          <Shield className="h-3 w-3 text-[#48CAE4]" />
          <span>Active Credentials:</span>
        </label>
        <select
          className="w-full text-xs font-semibold rounded bg-[#2a2a2a] hover:bg-[#323232] border border-gray-700 px-2 py-1.5 text-white focus:outline-none focus:ring-1 focus:ring-[#48CAE4]/50 transition"
          value={role}
          onChange={handleRoleChange}
        >
          <option value="Super Admin">🔑 Super Admin Control</option>
          <option value="Consultant">💼 Assigned Consultant</option>
          <option value="Admissions Officer">🎓 Admissions Officer</option>
          <option value="Finance Staff">💵 Finance Staff Desk</option>
        </select>
      </div>

      {/* View navigation items list */}
      <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1 scrollbar-thin">
        {allowedItems.map(item => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full text-left py-2 px-3 rounded-lg text-xs font-bold flex items-center space-x-3 transition duration-150 ${
                isActive 
                  ? 'bg-[#48CAE4]/15 text-[#48CAE4] border-l-2 border-[#48CAE4] pl-2.5' 
                  : 'hover:bg-gray-800/60 hover:text-white text-gray-400'
              }`}
            >
              <Icon className={`h-4 w-4 ${isActive ? 'text-[#48CAE4]' : 'text-gray-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer controls */}
      <div className="p-4 border-t border-[#2e2e2e] shrink-0 space-y-2">
        
        {/* Toggle dark / light state */}
        <button
          onClick={toggleTheme}
          className="w-full py-1.5 px-3 bg-[#2a2a2a] hover:bg-[#323232] border border-gray-750 rounded-lg text-xs flex items-center justify-between text-gray-400 hover:text-white transition"
        >
          <div className="flex items-center space-x-2">
            {theme === 'light' ? (
              <>
                <Moon className="h-4 w-4" />
                <span>Switch Dark Canvas</span>
              </>
            ) : (
              <>
                <Sun className="h-4 w-4 text-amber-400" />
                <span>Switch Light Canvas</span>
              </>
            )}
          </div>
          <span className="text-[8px] bg-[#3a3a3a] text-gray-300 font-mono px-1 rounded uppercase">UI Layout</span>
        </button>

        <div className="text-center pt-2">
          <p className="text-[9px] text-gray-500 font-serif tracking-wider">AHASA CRM v2.4.0 • Enterprise</p>
        </div>

      </div>

    </aside>
  );
}
