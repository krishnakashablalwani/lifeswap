import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from './hooks/useAuth';
import Navbar from './components/UI/Navbar';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SimulationPlayer from './pages/SimulationPlayer';
import AnalysisPage from './pages/AnalysisPage';
import WhatIfPage from './pages/WhatIfPage';
import CommunityPage from './pages/CommunityPage';
import QuickInsightPage from './pages/QuickInsightPage';

function BackgroundElements() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
      <div className="bg-mesh" />
      
      {/* Animated Blobs */}
      <motion.div 
        animate={{ 
          x: [0, 100, 0], 
          y: [0, 50, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="blob w-[500px] h-[500px] bg-accent-secondary/20 top-[-10%] left-[-10%]" 
      />
      
      <motion.div 
        animate={{ 
          x: [0, -80, 0], 
          y: [0, 100, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="blob w-[600px] h-[600px] bg-accent-primary/10 bottom-[10%] right-[-5%]" 
      />
      
      <motion.div 
        animate={{ 
          x: [0, 50, 0], 
          y: [0, -100, 0],
          scale: [1, 1.3, 1]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="blob w-[400px] h-[400px] bg-accent-tertiary/10 top-[40%] left-[30%]" 
      />
    </div>
  );
}

function AppLayout({ user, logout }) {
  const location = useLocation();
  const isSimulation = location.pathname.startsWith('/simulation');

  return (
    <div className="relative min-h-screen">
      <BackgroundElements />
      {!isSimulation && <Navbar user={user} onLogout={logout} />}
      <main className="relative z-10 w-full">
        <Routes>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/simulation/:id" element={<SimulationPlayer />} />
          <Route path="/analysis" element={<AnalysisPage />} />
          <Route path="/what-if" element={<WhatIfPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/quick-insight" element={<QuickInsightPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function AppRoutes() {
  const { user, login, loginWithGoogle, register, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="relative min-h-screen">
        <BackgroundElements />
        <Routes>
          <Route path="*" element={
            <LoginPage
              onLogin={login}
              onGoogleLogin={loginWithGoogle}
              onRegister={register}
            />
          } />
        </Routes>
      </div>
    );
  }

  return <AppLayout user={user} logout={logout} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

