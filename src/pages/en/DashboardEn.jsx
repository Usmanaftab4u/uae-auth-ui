import React from "react";
import { useEffect } from "react";
import { setPageTitle } from "../../utils/pageTitle";
import { useNavigate } from "react-router-dom";
import { getSessionUser, logout } from "../../utils/authStore.js";

export default function DashboardEn() {
  const navigate = useNavigate();
  const user = getSessionUser();

  useEffect(() => {
    setPageTitle({
      lang: "en",
      page: "Dashboard",
    });
  }, []);

  const onLogout = () => {
    logout();
    navigate("/en/login");
  };

  return (
    <section>
      <h1 className="title">Dashboard</h1>
      <p className="subtitle">
        Welcome {user?.fullName || ""} • Email: {user?.email || ""}
      </p>

      <button className="secondaryBtn" onClick={onLogout} type="button">
        Sign out
      </button>
    </section>
  );
}
