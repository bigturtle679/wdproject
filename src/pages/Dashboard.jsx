import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Calendar, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { useAuth } from '../hooks/useAuth';
import { useAttendanceStore } from '../store/useAttendanceStore';
import MetricCard from '../components/dashboard/MetricCard';

const chartData = [
  { name: 'Mon', attendance: 85 },
  { name: 'Tue', attendance: 92 },
  { name: 'Wed', attendance: 88 },
  { name: 'Thu', attendance: 95 },
  { name: 'Fri', attendance: 90 },
];

const Dashboard = () => {
  const { user, isTeacher } = useAuth();
  const attendance = useAttendanceStore((state) => state.attendance);
  const requests = useAttendanceStore((state) => state.requests);

  const studentAttendance = attendance.filter(a => a.studentId === user?.id);
  const attendancePercentage = studentAttendance.length > 0 
    ? Math.round((studentAttendance.filter(a => a.status === 'present').length / studentAttendance.length) * 100)
    : 0;

  const pendingRequests = requests.filter(r => r.status === 'pending');

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">
            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-maroon-400 to-burgundy-300">{user?.name.split(' ')[0]}</span>
          </h2>
          <p className="text-maroon-400 mt-1 font-medium flex items-center">
            <Calendar className="w-4 h-4 mr-2" />
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm font-medium hover:bg-white/10 transition-all flex items-center">
            <Clock className="w-4 h-4 mr-2 text-maroon-500" />
            History
          </button>
          <button className="px-4 py-2 maroon-gradient rounded-xl text-white text-sm font-bold shadow-lg shadow-maroon-900/30 hover:opacity-90 transition-all">
            Download Report
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {isTeacher ? (
          <>
            <MetricCard title="Total Students" value="124" icon={Users} trend="up" trendValue="12" />
            <MetricCard title="Avg. Attendance" value="92.4%" icon={CheckCircle2} trend="up" trendValue="3" />
            <MetricCard title="Pending Requests" value={pendingRequests.length} icon={AlertCircle} color="gold" />
            <MetricCard title="Daily Change" value="+4.2%" icon={TrendingUp} trend="up" trendValue="8" />
          </>
        ) : (
          <>
            <MetricCard title="Overall Attendance" value={`${attendancePercentage}%`} icon={CheckCircle2} trend="up" trendValue="5" />
            <MetricCard title="Total Lectures" value={studentAttendance.length} icon={Calendar} />
            <MetricCard title="Pending Corrections" value={requests.filter(r => r.studentId === user?.id && r.status === 'pending').length} icon={Clock} color="gold" />
            <MetricCard title="Rank in Class" value="#4" icon={TrendingUp} />
          </>
        )}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-xl font-bold text-white">Attendance Analytics</h4>
            <div className="flex bg-black/40 rounded-lg p-1 border border-white/5">
              <button className="px-3 py-1 bg-maroon-800 rounded-md text-[10px] font-bold text-white uppercase tracking-wider">Weekly</button>
              <button className="px-3 py-1 text-[10px] font-bold text-maroon-500 uppercase tracking-wider hover:text-white transition-colors">Monthly</button>
            </div>
          </div>
          
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorAttend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#800000" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#800000" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#800000', fontSize: 12, fontWeight: 500 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#800000', fontSize: 12, fontWeight: 500 }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1a0000', 
                    border: '1px solid #3d0404', 
                    borderRadius: '12px',
                    color: '#fff'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="attendance" 
                  stroke="#800000" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorAttend)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl">
          <h4 className="text-xl font-bold text-white mb-6">Recent Activities</h4>
          <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-start space-x-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-maroon-900/20 flex items-center justify-center text-maroon-400 group-hover:bg-maroon-800 group-hover:text-white transition-all">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white group-hover:text-maroon-300 transition-colors">Attendance Marked</p>
                  <p className="text-xs text-maroon-500 font-medium">Maths lecture • 2h ago</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-maroon-900 group-hover:text-maroon-500 transition-all" />
              </div>
            ))}
          </div>
          
          <button className="w-full mt-8 py-3 bg-white/5 border border-white/10 rounded-xl text-maroon-400 text-sm font-bold hover:bg-white/10 hover:text-white transition-all">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
