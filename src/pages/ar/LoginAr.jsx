import React, { useEffect, useMemo, useState } from "react";
import { setPageTitle } from "../../utils/pageTitle";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { clearFlash, getFlash, loginWithEmail } from "../../utils/authStore.js";
import { strictEmail } from "../../utils/validators.js";

export default function LoginAr() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const [flash, setFlash] = useState("");

  useEffect(() => {
    const msg = getFlash();
    if (msg) {
      setFlash(msg);
      clearFlash();
    }
  }, []);

  useEffect(() => {
    setPageTitle({ lang: "ar", page: "تسجيل الدخول" });
  }, []);

  const schema = useMemo(() => {
    return z.object({
      email: z
        .string()
        .min(1, "البريد الإلكتروني مطلوب")
        .refine(
          (v) => strictEmail.test(v),
          "يجب أن يكون البريد مثل name@domain.ae (لاحقة 2–3 أحرف)"
        ),
      password: z.string().min(1, "كلمة المرور مطلوبة"),
    });
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (values) => {
    setServerError("");
    const ok = loginWithEmail(values.email, values.password);
    if (!ok) {
      setServerError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      return;
    }
    navigate("/ar/dashboard");
  };

  return (
    <section>
      <h1 className="title">تسجيل الدخول</h1>
      <p className="subtitle">
        لا تملك حسابًا؟ <Link to="/ar/signup">أنشئ حسابًا</Link>
      </p>

      {flash ? <div className="alert success">{flash}</div> : null}
      {serverError ? <div className="alert error">{serverError}</div> : null}

      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label>البريد الإلكتروني</label>
          <input placeholder="name@domain.ae" {...register("email")} />
          {errors.email ? (
            <span className="err">{errors.email.message}</span>
          ) : null}
        </div>

        <div className="field">
          <label>كلمة المرور</label>
          <input type="password" {...register("password")} />
          {errors.password ? (
            <span className="err">{errors.password.message}</span>
          ) : null}
        </div>

        <button className="primaryBtn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "..." : "تسجيل الدخول"}
        </button>
      </form>
    </section>
  );
}
