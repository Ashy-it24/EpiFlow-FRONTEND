import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import WelcomePage from './pages/WelcomePage';
import Login from './pages/Login';
import PendingApproval from './pages/PendingApproval';
import ManagerDashboard from './pages/ManagerDashboard';
import EngineerDashboard from './pages/EngineerDashboard';

function AppRoutes() {
  const { user, loading, isManager } = useAuth();
  const [showWelcome, setShowWelcome] = useState(true);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 mx-auto mb-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-400 font-medium mt-4">Loading EpiFlow…</p>
        </div>
      </div>
    );
  }

  if (!user) {
    if (showWelcome) {
      return <WelcomePage onGetStarted={() => setShowWelcome(false)} />;
    }
    return (
      <Routes>
        <Route path="*" element={<Login onBack={() => setShowWelcome(true)} />} />
      </Routes>
    );
  }

  if (user.role === 'pending') {
    return (
      <Routes>
        <Route path="*" element={<PendingApproval />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route
        path="/"
        element={isManager ? <ManagerDashboard /> : <EngineerDashboard />}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
