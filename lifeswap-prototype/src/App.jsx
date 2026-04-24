import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import Navbar from './components/UI/Navbar';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SimulationPlayer from './pages/SimulationPlayer';
import AnalysisPage from './pages/AnalysisPage';
import WhatIfPage from './pages/WhatIfPage';
import CommunityPage from './pages/CommunityPage';
import QuickInsightPage from './pages/QuickInsightPage';

function AppLayout({ user, logout }) {
  const location = useLocation();
  const isSimulation = location.pathname.startsWith('/simulation');

  return (
    <>
      {!isSimulation && <Navbar user={user} onLogout={logout} />}
      <main className="min-h-screen">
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
    </>
  );
}

function AppRoutes() {
  const { user, login, loginWithGoogle, register, logout, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="*" element={
          <LoginPage
            onLogin={login}
            onGoogleLogin={loginWithGoogle}
            onRegister={register}
          />
        } />
      </Routes>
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
