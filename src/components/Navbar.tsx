import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Bell, Sparkles, User, HelpCircle, UserCheck } from 'lucide-react';

export default function Navbar() {
  const { 
    students, 
    notifications, 
    markNotificationRead, 
    setSelectedStudentId 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  // Search filter matching ID or Name
  const searchResults = searchQuery.trim() !== '' 
    ? students.filter(s => 
        s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.name.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const unreadNotifCount = notifications.filter(n => !n.read).length;

  return (
    <header className="bg-white dark:bg-[#1a1a1a] border-b border-gray-100 dark:border-zinc-800 h-16 px-6 flex items-center justify-between shrink-0 font-sans z-30 relative shadow-sm">
      
      {/* Search Input supporting autocomplete */}
      <div className="relative w-full max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            className="w-full text-xs font-semibold rounded-lg bg-gray-50 dark:bg-zinc-900 pl-10 pr-4 py-2 border border-gray-200 dark:border-zinc-800 focus:outline-none focus:ring-1 focus:ring-[#48CAE4] text-gray-950 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition duration-150"
            placeholder="Global search by Student ID (e.g. STU-112)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Autocomplete Dropdown list prioritizes Student ID */}
        {searchResults.length > 0 && (
          <div className="absolute top-12 left-0 w-full bg-white dark:bg-gray-800 shadow-2xl rounded-xl border border-gray-100 dark:border-gray-700 py-2 z-50 animate-fade-in text-xs font-semibold">
            <span className="text-[9px] text-gray-400 uppercase tracking-widest block px-4 py-1.5 border-b mb-1">
              Matching Admissions Roster Records
            </span>
            {searchResults.map(match => (
              <button
                key={match.id}
                onClick={() => {
                  setSelectedStudentId(match.id);
                  setSearchQuery('');
                }}
                className="w-full text-left px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-900 flex items-center justify-between transition text-gray-900 dark:text-white"
              >
                <div>
                  <h4 className="font-bold text-gray-950 dark:text-gray-100">{match.name}</h4>
                  <span className="text-[10px] text-gray-450 text-gray-500 font-medium italic block mt-0.5">{match.program}</span>
                </div>
                <span className="bg-sky-50 dark:bg-sky-955 dark:bg-sky-950/20 text-sky-600 font-mono text-[10px] px-2 py-0.5 rounded font-black">
                  {match.id}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right controls */}
      <div className="flex items-center space-x-4">
        
        {/* Help label */}
        <div className="text-right pr-4 border-r border-gray-200 dark:border-zinc-800 mr-2 hidden md:block">
          <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest leading-none">System Date</p>
          <span className="text-[11px] text-gray-700 dark:text-zinc-300 font-mono select-none mt-0.5 block">
            2026-05-27 UTC
          </span>
        </div>

        {/* Notifications Alert Dropdown */}
        <div className="relative text-xs">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-1.5 rounded-full hover:bg-gray-50 dark:hover:bg-zinc-900 relative text-gray-500 hover:text-[#48CAE4] dark:text-gray-400 transition"
          >
            <Bell className="h-5 w-5" />
            
            {unreadNotifCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white font-mono text-[8px] font-black h-4.5 w-4.5 rounded-full flex items-center justify-center animate-pulse shrink-0 border border-white">
                {unreadNotifCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-11 w-80 bg-white dark:bg-zinc-900 shadow-2xl rounded-2xl border border-gray-100 dark:border-zinc-800 py-2.5 z-40 text-xs font-semibold">
              <div className="flex items-center justify-between px-4 pb-2 border-b dark:border-zinc-850 mb-1.55">
                <span className="font-extrabold text-gray-900 dark:text-white">Relational Alerts</span>
                <span className="text-[10px] text-[#48CAE4] uppercase font-black">UTC Real-time</span>
              </div>
              <div className="divide-y dark:divide-zinc-805 max-h-64 overflow-y-auto pr-1">
                {notifications.map((notif) => (
                  <div 
                    key={notif.id} 
                    className={`p-3 space-y-1 hover:bg-gray-50 dark:hover:bg-zinc-850 transition ${notif.read ? 'opacity-60' : ''}`}
                    onClick={() => markNotificationRead(notif.id)}
                  >
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-black text-gray-900 dark:text-white">{notif.title}</span>
                      <span className="text-[9px] text-gray-400 font-mono">
                        {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-gray-550 leading-relaxed text-[11px] text-gray-600 dark:text-gray-300 font-normal">{notif.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Card */}
        <div className="flex items-center space-x-2 border-l pl-4 shrink-0 border-gray-100 dark:border-zinc-800 select-none">
          <div className="h-8 w-8 rounded-lg bg-[#48CAE4] flex items-center justify-center text-black text-xs font-black shadow-sm">
            <User className="h-4.5 w-4.5 text-slate-900" />
          </div>
          <div className="hidden sm:block text-left text-xs font-semibold">
            <h4 className="text-gray-950 dark:text-gray-100 font-bold leading-tight">Jane Doe</h4>
            <span className="text-[9px] text-gray-400 font-mono">Super Admin</span>
          </div>
        </div>

      </div>

    </header>
  );
}
