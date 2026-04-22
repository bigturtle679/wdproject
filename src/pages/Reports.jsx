import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  Download, 
  Filter, 
  Calendar, 
  TrendingUp, 
  TrendingDown,
  Info,
  ChevronDown,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useAttendanceStore } from '../store/useAttendanceStore';
import { cn } from '../utils/cn';

const COLORS = ['#800000', '#c02549', '#facc15', '#4d0000'];

const Reports = () => {
  const { user, isTeacher } = useAuth();
  const attendance = useAttendanceStore((state) => state.attendance);

  const subjectStats = [
    { name: 'Mathematics', attendance: 94, total: 20 },
    { name: 'Statistics', attendance: 82, total: 18 },
    { name: 'Linear Algebra', attendance: 88, total: 15 },
    { name: 'Algorithms', attendance: 90, total: 22 },
  ];

  const statusDistribution = [
    { name: 'Present', value: 85 },
    { name: 'Absent', value: 10 },
    { name: 'Excused', value: 5 },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Analytics & Reports</h2>
          <p className="text-maroon-400 mt-1 font-medium">Deep dive into attendance patterns and trends</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="flex items-center px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-maroon-300 hover:text-white transition-all text-sm font-bold">
            <Filter className="w-4 h-4 mr-2" />
            Filter View
          </button>
          <button className="maroon-gradient px-6 py-2 rounded-xl text-white font-bold shadow-lg shadow-maroon-900/30 hover:opacity-90 transition-all flex items-center">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Subject-wise Chart */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h4 className="text-xl font-bold text-white">Subject Breakdown</h4>
              <p className="text-xs text-maroon-500 font-medium mt-1">Average attendance percentage by course</p>
            </div>
            <Info className="w-4 h-4 text-maroon-700" />
          </div>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectStats}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#800000', fontSize: 10, fontWeight: 600 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#800000', fontSize: 10, fontWeight: 600 }} 
                />
                <Tooltip 
                  cursor={{ fill: '#ffffff05' }}
                  contentStyle={{ backgroundColor: '#1a0000', border: '1px solid #3d0404', borderRadius: '12px' }} 
                />
                <Bar 
                  dataKey="attendance" 
                  fill="#800000" 
                  radius={[6, 6, 0, 0]} 
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h4 className="text-xl font-bold text-white">Status Distribution</h4>
              <p className="text-xs text-maroon-500 font-medium mt-1">Global attendance status ratio</p>
            </div>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          
          <div className="h-80 flex flex-col md:flex-row items-center">
            <div className="flex-1 h-full w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a0000', border: '1px solid #3d0404', borderRadius: '12px' }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="md:w-48 space-y-4">
              {statusDistribution.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: COLORS[index] }} />
                    <span className="text-xs font-bold text-white">{item.name}</span>
                  </div>
                  <span className="text-xs font-mono text-maroon-400">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Table */}
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-white/5 flex items-center justify-between">
          <h4 className="text-xl font-bold text-white">Detailed Summary</h4>
          <button className="text-xs font-bold text-maroon-500 hover:text-white transition-colors flex items-center uppercase tracking-widest">
            View Full Log
            <ExternalLink className="w-3 h-3 ml-2" />
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left bg-black/20">
                <th className="p-6 text-[10px] font-bold text-maroon-500 uppercase tracking-[0.2em]">Student</th>
                <th className="p-6 text-[10px] font-bold text-maroon-500 uppercase tracking-[0.2em]">Roll No</th>
                <th className="p-6 text-[10px] font-bold text-maroon-500 uppercase tracking-[0.2em]">Classes Held</th>
                <th className="p-6 text-[10px] font-bold text-maroon-500 uppercase tracking-[0.2em]">Attended</th>
                <th className="p-6 text-[10px] font-bold text-maroon-500 uppercase tracking-[0.2em]">Percentage</th>
                <th className="p-6 text-[10px] font-bold text-maroon-500 uppercase tracking-[0.2em]">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { name: 'John Doe', roll: '2024CS01', held: 45, attended: 42, pct: 93, trend: 'up' },
                { name: 'Emma Wilson', roll: '2024CS02', held: 45, attended: 44, pct: 98, trend: 'up' },
                { name: 'James Brown', roll: '2024CS03', held: 45, attended: 32, pct: 71, trend: 'down' },
                { name: 'Alice Green', roll: '2024CS04', held: 45, attended: 40, pct: 89, trend: 'up' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors group">
                  <td className="p-6 font-bold text-white text-sm">{row.name}</td>
                  <td className="p-6 text-xs text-maroon-400 font-mono">{row.roll}</td>
                  <td className="p-6 text-xs text-maroon-500 font-bold">{row.held}</td>
                  <td className="p-6 text-xs text-maroon-500 font-bold">{row.attended}</td>
                  <td className="p-6">
                    <div className="flex items-center">
                      <div className="flex-1 h-1.5 bg-black/40 rounded-full mr-3 max-w-[100px] overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all duration-1000",
                            row.pct > 85 ? "bg-green-500" : row.pct > 75 ? "bg-gold-500" : "bg-red-500"
                          )} 
                          style={{ width: `${row.pct}%` }} 
                        />
                      </div>
                      <span className="text-xs font-bold text-white">{row.pct}%</span>
                    </div>
                  </td>
                  <td className="p-6">
                    {row.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
