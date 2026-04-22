import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Send, 
  Check, 
  X, 
  Clock, 
  Calendar, 
  BookOpen, 
  MessageSquare,
  AlertCircle,
  Plus,
  ArrowRight
} from 'lucide-react';
import { useAttendanceStore } from '../store/useAttendanceStore';
import { useAuth } from '../hooks/useAuth';
import { toast } from 'sonner';
import { cn } from '../utils/cn';

const CorrectionRequests = () => {
  const { user, isTeacher, isStudent } = useAuth();
  const requests = useAttendanceStore((state) => state.requests);
  const submitRequest = useAttendanceStore((state) => state.submitRequest);
  const updateRequestStatus = useAttendanceStore((state) => state.updateRequestStatus);
  const users = useAttendanceStore((state) => state.users);

  const [showNewRequest, setShowNewRequest] = useState(false);
  const [newRequestData, setNewRequestData] = useState({
    date: new Date().toISOString().split('T')[0],
    subject: 'Advanced Mathematics',
    reason: ''
  });

  const filteredRequests = isTeacher 
    ? requests 
    : requests.filter(r => r.studentId === user?.id);

  const handleSubmitRequest = (e) => {
    e.preventDefault();
    if (!newRequestData.reason) {
      toast.error('Please provide a reason for correction');
      return;
    }
    submitRequest({
      ...newRequestData,
      studentId: user?.id
    });
    toast.success('Correction request submitted!');
    setShowNewRequest(false);
    setNewRequestData({ date: new Date().toISOString().split('T')[0], subject: 'Advanced Mathematics', reason: '' });
  };

  const handleAction = (requestId, status) => {
    const comment = prompt(`Add a comment for this ${status} action (optional):`);
    updateRequestStatus(requestId, status, comment || '');
    toast.success(`Request ${status} successfully!`);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Correction Requests</h2>
          <p className="text-maroon-400 mt-1 font-medium">
            {isTeacher ? 'Manage and review student attendance applications' : 'Submit and track your attendance corrections'}
          </p>
        </div>
        
        {isStudent && (
          <button 
            onClick={() => setShowNewRequest(true)}
            className="maroon-gradient px-6 py-2.5 rounded-xl text-white font-bold shadow-lg shadow-maroon-900/30 hover:opacity-90 transition-all flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Application
          </button>
        )}
      </div>

      {/* New Request Modal (Mock) */}
      <AnimatePresence>
        {showNewRequest && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-[#1a0000] border border-white/10 rounded-[2rem] p-8 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-maroon-900/20 blur-3xl -z-10 rounded-full" />
              
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-white">Correction Application</h3>
                <button onClick={() => setShowNewRequest(false)} className="p-2 hover:bg-white/5 rounded-full text-maroon-500">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmitRequest} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-maroon-500 uppercase tracking-widest ml-1">Lecture Date</label>
                    <input 
                      type="date"
                      value={newRequestData.date}
                      onChange={(e) => setNewRequestData(prev => ({ ...prev, date: e.target.value }))}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-maroon-800 outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-maroon-500 uppercase tracking-widest ml-1">Subject</label>
                    <select 
                      value={newRequestData.subject}
                      onChange={(e) => setNewRequestData(prev => ({ ...prev, subject: e.target.value }))}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-maroon-800 outline-none"
                    >
                      <option>Advanced Mathematics</option>
                      <option>Statistics</option>
                      <option>Linear Algebra</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-maroon-500 uppercase tracking-widest ml-1">Reason for Correction</label>
                  <textarea 
                    value={newRequestData.reason}
                    onChange={(e) => setNewRequestData(prev => ({ ...prev, reason: e.target.value }))}
                    placeholder="E.g. Technical error during biometric scan, medical leave, etc."
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-maroon-800 outline-none min-h-[120px] resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full maroon-gradient text-white py-4 rounded-xl font-bold shadow-xl shadow-maroon-950/50 hover:opacity-90 transition-all flex items-center justify-center space-x-2 group"
                >
                  <span>Submit Application</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Requests List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredRequests.sort((a, b) => new Date(b.appliedOn) - new Date(a.appliedOn)).map((request) => {
          const student = users.find(u => u.id === request.studentId);
          return (
            <motion.div 
              layout
              key={request.id}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl overflow-hidden shadow-xl hover:shadow-maroon-900/10 transition-all group"
            >
              <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start space-x-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner",
                    request.status === 'pending' ? "bg-gold-900/20 text-gold-400" :
                    request.status === 'approved' ? "bg-green-900/20 text-green-400" : "bg-red-900/20 text-red-400"
                  )}>
                    <FileText className="w-6 h-6" />
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-lg font-bold text-white tracking-tight">#{request.id} - {request.subject}</h4>
                      <div className={cn(
                        "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        request.status === 'pending' ? "bg-gold-900/40 text-gold-400" :
                        request.status === 'approved' ? "bg-green-900/40 text-green-400" : "bg-red-900/40 text-red-400"
                      )}>
                        {request.status}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 mt-2">
                      <div className="flex items-center text-xs text-maroon-400 font-medium">
                        <Calendar className="w-3 h-3 mr-1.5" />
                        Target: {request.date}
                      </div>
                      <div className="flex items-center text-xs text-maroon-400 font-medium">
                        <Clock className="w-3 h-3 mr-1.5" />
                        Applied: {new Date(request.appliedOn).toLocaleDateString()}
                      </div>
                      {isTeacher && (
                        <div className="flex items-center text-xs text-maroon-400 font-medium bg-white/5 px-2 py-0.5 rounded-md">
                          <Plus className="w-3 h-3 mr-1.5" />
                          By: {student?.name}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  {isTeacher && request.status === 'pending' ? (
                    <>
                      <button 
                        onClick={() => handleAction(request.id, 'approved')}
                        className="p-3 bg-green-500/10 text-green-400 border border-green-500/20 rounded-xl hover:bg-green-500 hover:text-white transition-all shadow-lg"
                      >
                        <Check className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleAction(request.id, 'rejected')}
                        className="p-3 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-lg"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </>
                  ) : (
                    <button className="flex items-center text-maroon-500 text-xs font-bold hover:text-maroon-300 transition-colors uppercase tracking-widest px-4 py-2 bg-white/5 rounded-xl border border-white/5">
                      View Details
                      <ArrowRight className="w-3 h-3 ml-2" />
                    </button>
                  )}
                </div>
              </div>

              {/* Collapsible/Details area */}
              <div className="px-6 pb-6 pt-0 border-t border-white/5 bg-black/10">
                <div className="mt-4 space-y-4">
                  <div className="flex items-start space-x-3">
                    <MessageSquare className="w-4 h-4 text-maroon-700 mt-1" />
                    <div>
                      <p className="text-[10px] font-bold text-maroon-700 uppercase tracking-widest mb-1">Student Reason</p>
                      <p className="text-sm text-maroon-200 leading-relaxed italic">"{request.reason}"</p>
                    </div>
                  </div>
                  
                  {request.teacherComment && (
                    <div className="flex items-start space-x-3 bg-white/5 p-3 rounded-xl border border-white/5">
                      <AlertCircle className="w-4 h-4 text-burgundy-400 mt-1" />
                      <div>
                        <p className="text-[10px] font-bold text-burgundy-400 uppercase tracking-widest mb-1">Teacher's Note</p>
                        <p className="text-sm text-white leading-relaxed">{request.teacherComment}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}

        {filteredRequests.length === 0 && (
          <div className="p-20 text-center bg-white/5 border border-white/10 rounded-[2rem]">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-maroon-900/20 text-maroon-700 mb-4">
              <FileText className="w-8 h-8" />
            </div>
            <p className="text-maroon-400 font-medium tracking-wide">No correction applications found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CorrectionRequests;
