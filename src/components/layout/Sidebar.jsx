import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UserCheck, 
  FileText, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronRight,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { cn } from '../../utils/cn';

const Sidebar = () => {
  const { user, isTeacher, logout } = useAuth();

  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    ...(isTeacher ? [
      { name: 'Mark Attendance', href: '/mark-attendance', icon: UserCheck },
    ] : []),
    { name: 'Corrections', href: '/corrections', icon: FileText },
    { name: 'Reports', href: '/reports', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className="flex flex-col h-screen w-72 bg-maroon-950 text-white border-r border-maroon-900/50 shadow-2xl overflow-hidden relative group">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-maroon-800/20 blur-3xl -z-10 rounded-full" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-burgundy-800/20 blur-3xl -z-10 rounded-full" />

      {/* Logo Section */}
      <div className="p-8 flex items-center space-x-3">
        <div className="w-10 h-10 maroon-gradient rounded-xl flex items-center justify-center shadow-lg shadow-maroon-900/50">
          <GraduationCap className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Velure</h1>
          <p className="text-[10px] text-maroon-300 font-medium tracking-[0.2em] uppercase">Attendance Portal</p>
        </div>
      </div>

      {/* User Info */}
      <div className="px-6 py-4 mx-4 my-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
        <div className="flex items-center space-x-3">
          <img 
            src={user?.avatar} 
            alt={user?.name} 
            className="w-10 h-10 rounded-full border-2 border-maroon-700/50"
          />
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-[10px] text-maroon-400 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) => cn(
              "flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group/item",
              isActive 
                ? "bg-maroon-800 text-white shadow-lg shadow-maroon-900/50" 
                : "text-maroon-300 hover:bg-white/5 hover:text-white"
            )}
          >
            <div className="flex items-center space-x-3">
              <item.icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.name}</span>
            </div>
            <ChevronRight className={cn(
              "w-4 h-4 transition-transform duration-300 opacity-0 group-hover/item:opacity-100",
              "group-hover/item:translate-x-1"
            )} />
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-6 border-t border-maroon-900/50">
        <button 
          onClick={logout}
          className="flex items-center space-x-3 px-4 py-3 w-full text-maroon-400 hover:text-white hover:bg-red-900/20 rounded-xl transition-all group"
        >
          <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
