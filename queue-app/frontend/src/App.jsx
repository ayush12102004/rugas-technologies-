import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import QueuesPage from "./pages/QueuesPage";
import QueueDetailPage from "./pages/QueueDetailPage";
import DashboardPage from "./pages/DashboardPage";

import Navbar from "./components/Navbar";

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col relative overflow-hidden">
      {/* Background Ambience */}
      <div className="ambient-glow -top-40 -left-40"></div>
      <div className="ambient-glow -bottom-40 -right-40"></div>

      <Navbar />
      <main className="flex-1 w-full relative z-10">
        {children}
      </main>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <QueuesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/queues/:id"
        element={
          <ProtectedRoute>
            <QueueDetailPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/queues/:id/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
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
