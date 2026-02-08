import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Shell from "./components/Shell.jsx";
import { getSessionUser } from "./utils/authStore.js";

// EN pages
import SignupEn from "./pages/en/SignupEn.jsx";
import LoginEn from "./pages/en/LoginEn.jsx";
import DashboardEn from "./pages/en/DashboardEn.jsx";

// AR pages
import SignupAr from "./pages/ar/SignupAr.jsx";
import LoginAr from "./pages/ar/LoginAr.jsx";
import DashboardAr from "./pages/ar/DashboardAr.jsx";

function RequireAuth({ children, lang }) {
  const user = getSessionUser();
  if (!user) return <Navigate to={`/${lang}/login`} replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en/signup" replace />} />

      {/* English */}
      <Route
        path="/en/*"
        element={
          <Shell lang="en">
            <Routes>
              <Route path="signup" element={<SignupEn />} />
              <Route path="login" element={<LoginEn />} />
              <Route
                path="dashboard"
                element={
                  <RequireAuth lang="en">
                    <DashboardEn />
                  </RequireAuth>
                }
              />
              <Route path="*" element={<Navigate to="/en/signup" replace />} />
            </Routes>
          </Shell>
        }
      />

      {/* Arabic */}
      <Route
        path="/ar/*"
        element={
          <Shell lang="ar">
            <Routes>
              <Route path="signup" element={<SignupAr />} />
              <Route path="login" element={<LoginAr />} />
              <Route
                path="dashboard"
                element={
                  <RequireAuth lang="ar">
                    <DashboardAr />
                  </RequireAuth>
                }
              />
              <Route path="*" element={<Navigate to="/ar/signup" replace />} />
            </Routes>
          </Shell>
        }
      />

      <Route path="*" element={<Navigate to="/en/signup" replace />} />
    </Routes>
  );
}
