import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ScrollToTop } from "./components/ScrollToTop";
import { AnalyticsTracker } from "./components/AnalyticsTracker";
import { useAuth } from "./context/AuthContext";
import { HomePage } from "./features/home/HomePage";
import { DiagnosticPage } from "./features/diagnostic/DiagnosticPage";
import { ResultsPage } from "./features/results/ResultsPage";
import { LibraryPage } from "./features/library/LibraryPage";
import { EbookPage } from "./features/ebook/EbookPage";
import { DashboardPage } from "./features/dashboard/DashboardPage";
import { ConsultPage } from "./features/consult/ConsultPage";
import { AdminPage } from "./features/admin/AdminPage";
import { ResetPasswordPage } from "./features/auth/ResetPasswordPage";

// Requires a signed-in user; otherwise bounces home (the nav's Sign in
// button is always available to get back in).
function Protected({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <Layout>
      <ScrollToTop />
      <AnalyticsTracker />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/diagnostic" element={<DiagnosticPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/ebook" element={<EbookPage />} />
        <Route path="/consult" element={<ConsultPage />} />
        {/* AdminPage handles its own access states (signed out / not admin /
            admin), so it renders a clear page instead of silently redirecting. */}
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route
          path="/dashboard"
          element={
            <Protected>
              <DashboardPage />
            </Protected>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
