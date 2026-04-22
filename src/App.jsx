import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import AttendanceMarking from './pages/AttendanceMarking';
import CorrectionRequests from './pages/CorrectionRequests';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import { useAuth } from './hooks/useAuth';

const PrivateLayout = ({ children }) => {
  const { user } = useAuth();
  
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="flex h-screen bg-[#050000] overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative">
        {/* Abstract background blobs */}
        <div className="fixed top-[-10%] right-[-10%] w-[40%] h-[40%] bg-maroon-900/10 blur-[120px] rounded-full -z-10" />
        <div className="fixed bottom-[-10%] left-[10%] w-[30%] h-[30%] bg-burgundy-900/10 blur-[100px] rounded-full -z-10" />
        
        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <PrivateLayout>
            <Dashboard />
          </PrivateLayout>
        } />
        
        <Route path="/mark-attendance" element={
          <PrivateLayout>
            <AttendanceMarking />
          </PrivateLayout>
        } />
        
        <Route path="/corrections" element={
          <PrivateLayout>
            <CorrectionRequests />
          </PrivateLayout>
        } />
        
        <Route path="/reports" element={
          <PrivateLayout>
            <Reports />
          </PrivateLayout>
        } />
        
        <Route path="/settings" element={
          <PrivateLayout>
            <Settings />
          </PrivateLayout>
        } />
      </Routes>
      <Toaster richColors position="top-right" />
    </Router>
  );
}

export default App;
