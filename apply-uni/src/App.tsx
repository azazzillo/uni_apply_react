// src/App.tsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/useAuthStore";

import Header from "./components/layout/Header";
// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ApplicantDashboard from "./pages/ApplicantDashboard";
import SecretaryDashboard from "./pages/SecretaryDashboard";
// ... остальные страницы

function ProtectedRoute({ 
  children, 
  requiredRole 
}: { 
  children: React.ReactNode;           // ← измени с JSX.Element на React.ReactNode
  requiredRole: "applicant" | "secretary" 
}) {
  const { user } = useAuthStore();
  
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== requiredRole) return <Navigate to="/" replace />;

  return <>{children}</>;   // оборачиваем в React.Fragment на всякий случай
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-zinc-950">
        {/* Header всегда */}
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Абитуриент */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requiredRole="applicant">
                <ApplicantDashboard />
              </ProtectedRoute>
            }
          />
          {/* Добавь /exams, /results, /competition и т.д. */}

          {/* Секретарь */}
          <Route
            path="/secretary"
            element={
              <ProtectedRoute requiredRole="secretary">
                <SecretaryDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}