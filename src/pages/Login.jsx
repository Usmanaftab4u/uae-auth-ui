import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { login } from "../utils/authStore";
import { setPageTitle } from "../utils/pageTitle";

const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,3}$/;

export default function Login() {
  const { lang } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [authErrorKey, setAuthErrorKey] = useState("");

  const schema = z.object({
    email: z
      .string()
      .min(1, "validation.required")
      .regex(emailRegex, "validation.email"),
    password: z.string().min(1, "validation.required"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
    mode: "onSubmit",
  });

  useEffect(() => {
    setPageTitle({ page: t("nav.login"), siteName: t("siteName") });
  }, [t]);

  const onSubmit = (values) => {
    setAuthErrorKey("");
    const result = login(values);

    if (!result.ok) {
      // Store KEY, not translated string
      setAuthErrorKey("messages.invalidCredentials");
      return;
    }

    navigate(`/${lang}/dashboard`);
  };

  return (
    <div className="card">
      <h1 className="title">{t("nav.login")}</h1>

      <form
        className="form"
        onSubmit={handleSubmit(onSubmit)}
        autoComplete="off"
        noValidate
      >
        <div className="field">
          <label>{t("fields.email")}</label>
          <input dir="ltr" {...register("email")} />
          {errors.email && (
            <div className="error">{t(errors.email.message)}</div>
          )}
        </div>

        <div className="field">
          <label>{t("fields.password")}</label>
          <input
            type="password"
            autoComplete="current-password"
            {...register("password")}
          />
          {errors.password && (
            <div className="error">{t(errors.password.message)}</div>
          )}
        </div>

        {authErrorKey ? <div className="error">{t(authErrorKey)}</div> : null}

        <button
          className="btn primary primaryBtn"
          type="submit"
          disabled={isSubmitting}
        >
          {t("actions.signIn")}
        </button>
      </form>
    </div>
  );
}
