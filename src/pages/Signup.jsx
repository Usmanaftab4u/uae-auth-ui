import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { signup } from "../utils/authStore";
import { setPageTitle } from "../utils/pageTitle";

// Email: must have @ and TLD 2–3 letters (e.g. .ae .co .com)
const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,3}$/;

// Password: min 8, 1 lower, 1 upper, 1 digit, 1 special
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

// UAE mobile: 0501234567 OR +971501234567 OR 971501234567
const uaePhoneRegex = /^(?:\+971|971|0)?5\d{8}$/;

export default function Signup() {
  const { lang } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();

  // IMPORTANT: Error messages are KEYS, not translated strings
  // So UI can translate them dynamically when language changes.
  const schema = z
    .object({
      fullName: z.string().min(1, "validation.required"),
      email: z
        .string()
        .min(1, "validation.required")
        .regex(emailRegex, "validation.email"),
      phone: z
        .string()
        .optional()
        .or(z.literal(""))
        .refine((v) => !v || uaePhoneRegex.test(v), "validation.phone"),
      password: z
        .string()
        .min(1, "validation.required")
        .regex(passwordRegex, "validation.password"),
      confirmPassword: z.string().min(1, "validation.required"),
      terms: z.boolean().refine((v) => v === true, "validation.terms"),
    })
    .refine((data) => data.password === data.confirmPassword, {
      path: ["confirmPassword"],
      message: "validation.confirmPassword",
    });

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
    mode: "onSubmit",
  });

  useEffect(() => {
    setPageTitle({ page: t("nav.signup"), siteName: t("siteName") });
  }, [t]);

  const onSubmit = (values) => {
    const result = signup(values);

    if (!result.ok && result.reason === "EMAIL_EXISTS") {
      // store key for dynamic translation
      setError("email", { type: "manual", message: "validation.emailExists" });
      return;
    }

    navigate(`/${lang}/login`);
  };

  return (
    <div className="card">
      <h1 className="title">{t("nav.signup")}</h1>

      <form
        className="form"
        onSubmit={handleSubmit(onSubmit)}
        autoComplete="off"
        noValidate
      >
        <div className="field">
          <label>{t("fields.fullName")}</label>
          <input {...register("fullName")} />
          {errors.fullName && (
            <div className="error">{t(errors.fullName.message)}</div>
          )}
        </div>

        <div className="field">
          <label>{t("fields.email")}</label>
          <input dir="ltr" {...register("email")} />
          {errors.email && (
            <div className="error">{t(errors.email.message)}</div>
          )}
        </div>

        <div className="field">
          <label>{t("fields.phone")}</label>
          <input dir="ltr" {...register("phone")} />
          {errors.phone && (
            <div className="error">{t(errors.phone.message)}</div>
          )}
        </div>

        <div className="field">
          <label>{t("fields.password")}</label>
          <input
            type="password"
            autoComplete="new-password"
            {...register("password")}
          />
          {errors.password && (
            <div className="error">{t(errors.password.message)}</div>
          )}
        </div>

        <div className="field">
          <label>{t("fields.confirmPassword")}</label>
          <input
            type="password"
            autoComplete="new-password"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <div className="error">{t(errors.confirmPassword.message)}</div>
          )}
        </div>

        <label className="checkbox">
          <input type="checkbox" {...register("terms")} />
          <span>{t("fields.agreeTerms")}</span>
        </label>
        {errors.terms && <div className="error">{t(errors.terms.message)}</div>}

        <button
          className="btn primary primaryBtn"
          type="submit"
          disabled={isSubmitting}
        >
          {t("actions.createAccount")}
        </button>
      </form>
    </div>
  );
}
