import React from "react";
import { useEffect } from "react";
import { setPageTitle } from "../../utils/pageTitle";
import { useNavigate } from "react-router-dom";
import { getSessionUser, logout } from "../../utils/authStore.js";

export default function DashboardAr() {
  const navigate = useNavigate();
  const user = getSessionUser();

  useEffect(() => {
      setPageTitle({ lang: "ar", page: "لوحة التحكم" });
    }, []);

  const onLogout = () => {
    logout();
    navigate("/ar/login");
  };

  return (
    <section>
      <h1 className="title">لوحة التحكم</h1>
      <p className="subtitle">
        مرحباً {user?.fullName || ""} • البريد الإلكتروني: {user?.email || ""}
      </p>

      <button className="secondaryBtn" onClick={onLogout} type="button">
        تسجيل الخروج
      </button>
    </section>
  );
}
