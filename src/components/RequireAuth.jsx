import { Navigate, useParams } from "react-router-dom";
import { getSessionUser } from "../utils/authStore";

export default function RequireAuth({ children }) {
  const { lang } = useParams();
  const user = getSessionUser();

  if (!user) return <Navigate to={`/${lang || "en"}/login`} replace />;
  return children;
}
