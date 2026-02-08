import React, { useMemo, useState } from "react";
import { useEffect } from "react";
import { setPageTitle } from "../../utils/pageTitle";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { addUser, findUserByEmail, setFlash } from "../../utils/authStore.js";
import {
  strictEmail,
  strongPassword,
  uaePhone,
} from "../../utils/validators.js";

export default function SignupAr() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const schema = useMemo(() => {
    return z
      .object({
        fullName: z.string().min(1, "الاسم الكامل مطلوب"),
        email: z
          .string()
          .min(1, "البريد الإلكتروني مطلوب")
          .refine(
            (v) => strictEmail.test(v),
            "يجب أن يكون البريد مثل name@domain.ae"
          ),
        phone: z
          .string()
          .optional()
          .or(z.literal(""))
          .refine(
            (v) => !v || uaePhone.test(v),
            "أدخل رقم هاتف إماراتي صحيح (مثال: ٠٥٠١٢٣٤٥٦٧)"
          ),
        password: z
          .string()
          .min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل")
          .refine(
            (v) => strongPassword.test(v),
            "يجب أن تحتوي كلمة المرور على حرف كبير وحرف صغير ورقم ورمز خاص"
          ),
        confirmPassword: z.string().min(1, "تأكيد كلمة المرور مطلوب"),
        terms: z.boolean().refine((v) => v === true, "يجب الموافقة على الشروط"),
      })
      .refine((data) => data.password === data.confirmPassword, {
        path: ["confirmPassword"],
        message: "كلمتا المرور غير متطابقتين",
      });
  }, []);

  useEffect(() => {
    setPageTitle({
      lang: "ar",
      page: "إنشاء حساب",
    });
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (values) => {
    setServerError("");

    const existing = findUserByEmail(values.email);
    if (existing) {
      setServerError("هذا البريد مسجل بالفعل. يرجى تسجيل الدخول.");
      return;
    }

    addUser(
      {
        fullName: values.fullName,
        email: values.email,
        phone: values.phone || "",
      },
      values.password
    );

    setFlash("تم إنشاء الحساب بنجاح. يرجى تسجيل الدخول.");
    navigate("/ar/login");
  };

  return (
    <section>
      <h1 className="title">إنشاء حساب</h1>
      <p className="subtitle">
        لديك حساب بالفعل؟ <Link to="/ar/login">اذهب لتسجيل الدخول</Link>
      </p>

      {serverError ? <div className="alert error">{serverError}</div> : null}

      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label>الاسم الكامل</label>
          <input placeholder="محمد أحمد" {...register("fullName")} />
          {errors.fullName ? (
            <span className="err">{errors.fullName.message}</span>
          ) : null}
        </div>

        <div className="field">
          <label>البريد الإلكتروني</label>
          <input placeholder="name@domain.ae" {...register("email")} />
          {errors.email ? (
            <span className="err">{errors.email.message}</span>
          ) : null}
        </div>

        <div className="field">
          <label>رقم الهاتف المتحرك</label>
          <input placeholder="٠٥٠١٢٣٤٥٦٧" {...register("phone")} />
          {errors.phone ? (
            <span className="err">{errors.phone.message}</span>
          ) : null}
        </div>

        <div className="grid2">
          <div className="field">
            <label>كلمة المرور</label>
            <input type="password" {...register("password")} />
            {errors.password ? (
              <span className="err">{errors.password.message}</span>
            ) : null}
          </div>

          <div className="field">
            <label>تأكيد كلمة المرور</label>
            <input type="password" {...register("confirmPassword")} />
            {errors.confirmPassword ? (
              <span className="err">{errors.confirmPassword.message}</span>
            ) : null}
          </div>
        </div>

        <label className="checkbox">
          <input type="checkbox" {...register("terms")} />
          <span>أوافق على الشروط والأحكام</span>
        </label>
        {errors.terms ? (
          <span className="err">{errors.terms.message}</span>
        ) : null}

        <button className="primaryBtn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "..." : "إنشاء حساب"}
        </button>
      </form>
    </section>
  );
}
