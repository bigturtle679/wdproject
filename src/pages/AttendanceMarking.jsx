import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Calendar, 
  BookOpen, 
  Check, 
  X, 
  Upload, 
  Search,
  CheckCircle,
  AlertCircle,
  Loader2,
  FileSpreadsheet
} from 'lucide-react';
import { useAttendanceStore } from '../store/useAttendanceStore';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'sonner';
import { cn } from '../utils/cn';

const AttendanceMarking = () => {
  const { user } = useAuth();
  const users = useAttendanceStore((state) => state.users);
  const markAttendance = useAttendanceStore((state) => state.markAttendance);
  
  const [selectedClass, setSelectedClass] = useState('CS101');
  const [selectedSubject, setSelectedSubject] = useState(user?.subjects[0] || '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [search, setSearch] = useState('');
  const [attendanceData, setAttendanceData] = useState({}); // { studentId: 'present' | 'absent' }
  const [isSubmitting, setIsSubmitting] = useState(false);

  const students = users.filter(u => u.role === 'student' && u.class === selectedClass);
  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.rollNo.toLowerCase().includes(search.toLowerCase())
  );

  const handleToggle = (id, status) => {
    setAttendanceData(prev => ({
      ...prev,
      [id]: status
    }));
  };

  const handleMarkAll = (status) => {
    const newData = {};
    students.forEach(s => {
      newData[s.id] = status;
    });
    setAttendanceData(newData);
    toast.info(`Marked all as ${status}`);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Simulate parsing
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 1500)),
      {
        loading: 'Parsing attendance sheet...',
        success: () => {
          // In a real app, use PapaParse or xlsx here
          // For demo, we'll mark some students as present based on mock logic
          const newData = { ...attendanceData };
          students.forEach((s, i) => {
            if (i % 3 !== 0) newData[s.id] = 'present';
            else newData[s.id] = 'absent';
          });
          setAttendanceData(newData);
          return 'Successfully imported 124 records!';
        },
        error: 'Failed to parse file'
      }
    );
  };

  const handleSubmit = async () => {
    if (Object.keys(attendanceData).length === 0) {
      toast.error('Please mark attendance for at least one student');
      return;
    }

    setIsSubmitting(true);
    const records = Object.entries(attendanceData).map(([studentId, status]) => ({
      studentId,
      status,
      date,
      subject: selectedSubject
    }));

    await new Promise(r => setTimeout(r, 1000));
    markAttendance(records);
    toast.success('Attendance saved successfully!');
    setIsSubmitting(false);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Mark Attendance</h2>
          <p className="text-maroon-400 mt-1 font-medium">Capture daily attendance for your active classes</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <label className="flex items-center px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-maroon-300 hover:text-white transition-all text-sm font-bold cursor-pointer">
            <Upload className="w-4 h-4 mr-2" />
            Upload CSV
            <input type="file" className="hidden" accept=".csv,.xlsx" onChange={handleFileUpload} />
          </label>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="maroon-gradient px-6 py-2 rounded-xl text-white font-bold shadow-lg shadow-maroon-900/30 hover:opacity-90 transition-all flex items-center disabled:opacity-50"
          >
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Check className="w-4 h-4 mr-2" />}
            Submit Records
          </button>
        </div>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-6 rounded-2xl space-y-4">
          <label className="text-xs font-bold text-maroon-500 uppercase tracking-[0.2em] flex items-center">
            <Users className="w-3 h-3 mr-2" />
            Select Class
          </label>
          <select 
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-maroon-800 outline-none appearance-none cursor-pointer"
          >
            <option value="CS101">CS101 - Computer Science</option>
            <option value="CS102">CS102 - Data Structures</option>
          </select>
        </div>

        <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-6 rounded-2xl space-y-4">
          <label className="text-xs font-bold text-maroon-500 uppercase tracking-[0.2em] flex items-center">
            <BookOpen className="w-3 h-3 mr-2" />
            Select Subject
          </label>
          <select 
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-maroon-800 outline-none appearance-none cursor-pointer"
          >
            {user?.subjects.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-6 rounded-2xl space-y-4">
          <label className="text-xs font-bold text-maroon-500 uppercase tracking-[0.2em] flex items-center">
            <Calendar className="w-3 h-3 mr-2" />
            Lecture Date
          </label>
          <input 
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-maroon-800 outline-none"
          />
        </div>
      </div>

      {/* Main Grid */}
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-2xl">
        {/* Controls */}
        <div className="p-6 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative group w-full max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-maroon-500 group-focus-within:text-maroon-400 transition-colors" />
            <input 
              type="text"
              placeholder="Search by name or roll number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-black/20 border border-white/5 rounded-xl py-2.5 pl-11 pr-4 text-white placeholder:text-maroon-900 focus:outline-none focus:ring-2 focus:ring-maroon-800/50 transition-all text-sm"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => handleMarkAll('present')}
              className="px-4 py-2 bg-green-500/10 text-green-400 border border-green-500/20 rounded-xl text-xs font-bold hover:bg-green-500/20 transition-all"
            >
              Mark All Present
            </button>
            <button 
              onClick={() => handleMarkAll('absent')}
              className="px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl text-xs font-bold hover:bg-red-500/20 transition-all"
            >
              Mark All Absent
            </button>
          </div>
        </div>

        {/* Student Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5 text-left bg-black/20">
                <th className="p-6 text-[10px] font-bold text-maroon-500 uppercase tracking-[0.2em]">Student Info</th>
                <th className="p-6 text-[10px] font-bold text-maroon-500 uppercase tracking-[0.2em]">Roll Number</th>
                <th className="p-6 text-[10px] font-bold text-maroon-500 uppercase tracking-[0.2em]">Attendance Status</th>
                <th className="p-6 text-[10px] font-bold text-maroon-500 uppercase tracking-[0.2em]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-white/5 transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-xl bg-maroon-900/20 border border-white/5 flex items-center justify-center overflow-hidden">
                        <img src={student.avatar} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white group-hover:text-maroon-300 transition-colors">{student.name}</p>
                        <p className="text-[10px] text-maroon-500 font-medium uppercase">{student.class}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className="text-xs font-mono font-medium text-maroon-400">{student.rollNo}</span>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center space-x-2">
                      <div className={cn(
                        "flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        attendanceData[student.id] === 'present' ? "bg-green-500/10 text-green-400" : 
                        attendanceData[student.id] === 'absent' ? "bg-red-500/10 text-red-400" : "bg-white/5 text-maroon-700"
                      )}>
                        {attendanceData[student.id] || 'Not Marked'}
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleToggle(student.id, 'present')}
                        className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                          attendanceData[student.id] === 'present' 
                            ? "bg-green-500 text-white shadow-lg shadow-green-900/30" 
                            : "bg-white/5 text-maroon-700 hover:bg-green-500/20 hover:text-green-400"
                        )}
                      >
                        <CheckCircle className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleToggle(student.id, 'absent')}
                        className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                          attendanceData[student.id] === 'absent' 
                            ? "bg-red-500 text-white shadow-lg shadow-red-900/30" 
                            : "bg-white/5 text-maroon-700 hover:bg-red-500/20 hover:text-red-400"
                        )}
                      >
                        <AlertCircle className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredStudents.length === 0 && (
          <div className="p-20 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-maroon-900/20 text-maroon-700 mb-4">
              <Users className="w-8 h-8" />
            </div>
            <p className="text-maroon-400 font-medium tracking-wide">No students found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendanceMarking;
