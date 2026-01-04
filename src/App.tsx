import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { DashboardLayout } from './layouts/DashboardLayout';
import { DashboardHome } from './modules/dashboard/DashboardHome';
import { DiscoveryPage } from './modules/discovery/DiscoveryPage';
import { AssessPage } from './modules/assess/AssessPage';
import { MobilizePage } from './modules/mobilize/MobilizePage';
import { ExecutionPage } from './modules/execution/ExecutionPage';
import { ReportsPage } from './modules/reports/ReportsPage';
import { LoginPage } from './modules/auth/LoginPage';
import { ConfigurationHubPage } from './modules/config/ConfigurationHubPage';
import { useAppStore } from './store/useAppStore';
import { ThemeProvider } from './contexts/ThemeContext';

const AuthGuard = () => {
  const isAuthenticated = useAppStore(state => state.isAuthenticated);
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename="/cmigrate-agentic-app">
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<AuthGuard />}>
            <Route path="/" element={<DashboardLayout />}>
              <Route index element={<DashboardHome />} />
              <Route path="discovery" element={<DiscoveryPage />} />
              <Route path="assess" element={<AssessPage />} />
              <Route path="mobilize" element={<MobilizePage />} />
              <Route path="execution" element={<ExecutionPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="config" element={<ConfigurationHubPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
