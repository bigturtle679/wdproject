import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAttendanceStore } from '../store/useAttendanceStore';
import { GraduationCap, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const login = useAttendanceStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const success = login(email, password);
    if (success) {
      toast.success('Welcome back to Velure!');
      navigate('/');
    } else {
      toast.error('Invalid credentials. Hint: 1234');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#050000] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-maroon-900/20 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-burgundy-900/10 blur-[100px] rounded-full -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 maroon-gradient rounded-3xl shadow-2xl shadow-maroon-900/50 mb-6 group transition-transform hover:scale-110">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Velure</h1>
          <p className="text-maroon-400 font-medium uppercase tracking-[0.3em] text-xs">Premium Attendance System</p>
        </div>

        <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
          {/* Glass highlight */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-maroon-200 ml-1">Institutional Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-maroon-500 group-focus-within:text-maroon-400 transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="teacher@demo.com"
                  className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-maroon-900 focus:outline-none focus:ring-2 focus:ring-maroon-800 transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-maroon-200 ml-1">Security Key</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-maroon-500 group-focus-within:text-maroon-400 transition-colors" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-maroon-900 focus:outline-none focus:ring-2 focus:ring-maroon-800 transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full maroon-gradient text-white py-4 rounded-2xl font-bold shadow-xl shadow-maroon-950/50 hover:opacity-90 transition-all flex items-center justify-center space-x-2 group"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-maroon-400 text-sm">
              Demo accounts: <span className="text-maroon-200">teacher@demo.com</span> | <span className="text-maroon-200">student1@demo.com</span>
            </p>
          </div>
        </div>
        
        <p className="text-center mt-8 text-maroon-900 text-xs font-medium uppercase tracking-widest">
          &copy; 2024 Velure Technologies
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
