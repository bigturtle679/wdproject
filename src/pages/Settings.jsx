import React from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  Moon, 
  Sun, 
  Database, 
  Trash2, 
  RefreshCw,
  LogOut,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useAttendanceStore } from '../store/useAttendanceStore';
import { toast } from 'sonner';

const Settings = () => {
  const { user, logout } = useAuth();
  const resetData = useAttendanceStore((state) => state.resetData);

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data? This will clear all attendance records and requests.')) {
      resetData();
      toast.success('System reset successfully');
      window.location.reload();
    }
  };

  const sections = [
    {
      title: 'Personal Info',
      items: [
        { icon: User, label: 'Profile Settings', description: 'Update your avatar and contact info', action: 'Edit' },
        { icon: Shield, label: 'Security', description: 'Change password and manage sessions', action: 'Manage' },
      ]
    },
    {
      title: 'System Preferences',
      items: [
        { icon: Bell, label: 'Notifications', description: 'Configure alerts for attendance alerts', action: 'Configure' },
        { icon: Moon, label: 'Appearance', description: 'Toggle between dark and light themes', action: 'Dark', toggle: true },
      ]
    },
    {
      title: 'Danger Zone',
      items: [
        { icon: Database, label: 'Reset Data', description: 'Wipe all local storage data', action: 'Reset', danger: true, onClick: handleReset },
        { icon: Trash2, label: 'Clear Cache', description: 'Remove temporary files and assets', action: 'Clear', danger: true },
      ]
    }
  ];

  return (
    <div className="space-y-10 pb-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">System Settings</h2>
          <p className="text-maroon-400 mt-1 font-medium">Manage your account and platform preferences</p>
        </div>
        
        <button 
          onClick={logout}
          className="px-6 py-2.5 bg-red-950/20 border border-red-900/30 text-red-400 rounded-xl text-sm font-bold hover:bg-red-900/20 transition-all flex items-center"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Log Out Session
        </button>
      </div>

      {/* Profile Banner */}
      <div className="relative group overflow-hidden bg-maroon-950 rounded-[2.5rem] border border-maroon-900/50 p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-maroon-800/20 blur-[100px] -z-10 rounded-full group-hover:scale-150 transition-transform duration-1000" />
        
        <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
          <div className="relative">
            <img 
              src={user?.avatar} 
              alt={user?.name} 
              className="w-24 h-24 rounded-3xl border-2 border-white/10 shadow-2xl"
            />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 maroon-gradient rounded-xl border border-white/10 flex items-center justify-center text-white shadow-lg">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          
          <div className="text-center md:text-left flex-1">
            <h3 className="text-2xl font-bold text-white mb-1">{user?.name}</h3>
            <p className="text-maroon-400 font-medium">{user?.email}</p>
            <div className="mt-3 flex flex-wrap justify-center md:justify-start gap-2">
              <span className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-maroon-500 uppercase tracking-widest">{user?.role}</span>
              {user?.role === 'teacher' && <span className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-maroon-500 uppercase tracking-widest">Faculty</span>}
              {user?.role === 'student' && <span className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-maroon-500 uppercase tracking-widest">Batch 2024</span>}
            </div>
          </div>
          
          <button className="maroon-gradient px-8 py-3 rounded-2xl text-white font-bold shadow-xl shadow-maroon-950/50 hover:scale-105 transition-all">
            Update Profile
          </button>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {sections.map((section) => (
          <div key={section.title} className="space-y-4">
            <h4 className="text-xs font-bold text-maroon-700 uppercase tracking-[0.3em] ml-2">{section.title}</h4>
            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-xl">
              {section.items.map((item, idx) => (
                <div 
                  key={item.label}
                  onClick={item.onClick}
                  className={cn(
                    "p-6 flex items-center justify-between group cursor-pointer transition-colors",
                    idx !== section.items.length - 1 ? "border-b border-white/5" : "",
                    "hover:bg-white/5"
                  )}
                >
                  <div className="flex items-center space-x-4">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                      item.danger ? "bg-red-950/20 text-red-500 group-hover:bg-red-500 group-hover:text-white" : "bg-maroon-900/20 text-maroon-500 group-hover:bg-maroon-800 group-hover:text-white"
                    )}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{item.label}</p>
                      <p className="text-xs text-maroon-500 font-medium">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    {item.toggle ? (
                      <div className="w-12 h-6 bg-black/40 rounded-full border border-white/10 relative p-1">
                        <div className="w-4 h-4 bg-maroon-500 rounded-full" />
                      </div>
                    ) : (
                      <span className={cn(
                        "text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-lg border",
                        item.danger ? "border-red-900/50 text-red-500" : "border-white/10 text-maroon-700"
                      )}>
                        {item.action}
                      </span>
                    )}
                    <ChevronRight className="w-4 h-4 text-maroon-900 group-hover:text-maroon-500 transition-all group-hover:translate-x-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center pt-8 border-t border-white/5">
        <p className="text-maroon-900 text-[10px] font-bold uppercase tracking-[0.5em]">Velure System v1.0.4 • Last checked 2m ago</p>
      </div>
    </div>
  );
};

export default Settings;
