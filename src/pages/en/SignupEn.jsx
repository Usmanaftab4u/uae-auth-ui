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

export default function SignupEn() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const schema = useMemo(() => {
    return z
      .object({
        fullName: z.string().min(1, "Full name is required"),
        email: z
          .string()
          .min(1, "Email is required")
          .refine(
            (v) => strictEmail.test(v),
            "Email must be like name@domain.ae"
          ),
        phone: z
          .string()
          .optional()
          .or(z.literal(""))
          .refine(
            (v) => !v || uaePhone.test(v),
            "Enter a valid UAE mobile number (e.g. 0501234567)"
          ),
        password: z
          .string()
          .min(8, "Password must be at least 8 characters")
          .refine(
            (v) => strongPassword.test(v),
            "Password must include 1 uppercase, 1 lowercase, 1 number, and 1 special character"
          ),
        confirmPassword: z.string().min(1, "Confirm password is required"),
        terms: z
          .boolean()
          .refine((v) => v === true, "You must accept the terms"),
      })
      .refine((data) => data.password === data.confirmPassword, {
        path: ["confirmPassword"],
        message: "Passwords do not match",
      });
  }, []);

  useEffect(() => {
    setPageTitle({
      lang: "en",
      page: "Create account",
    });
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values) => {
    setServerError("");

    const existing = findUserByEmail(values.email);
    if (existing) {
      setServerError("Email already registered. Please sign in.");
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

    setFlash("Account created successfully. Please sign in.");
    navigate("/en/login");
  };

  return (
    <section>
      <h1 className="title">Create account</h1>
      <p className="subtitle">
        Already have an account? <Link to="/en/login">Go to login</Link>
      </p>

      {serverError ? <div className="alert error">{serverError}</div> : null}

      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label>Full name</label>
          <input placeholder="Muhammad Ahmed" {...register("fullName")} />
          {errors.fullName ? (
            <span className="err">{errors.fullName.message}</span>
          ) : null}
        </div>

        <div className="field">
          <label>Email</label>
          <input placeholder="name@domain.ae" {...register("email")} />
          {errors.email ? (
            <span className="err">{errors.email.message}</span>
          ) : null}
        </div>

        <div className="field">
          <label>Mobile number</label>
          <input placeholder="0501234567" {...register("phone")} />
          {errors.phone ? (
            <span className="err">{errors.phone.message}</span>
          ) : null}
        </div>

        <div className="grid2">
          <div className="field">
            <label>Password</label>
            <input type="password" {...register("password")} />
            {errors.password ? (
              <span className="err">{errors.password.message}</span>
            ) : null}
          </div>

          <div className="field">
            <label>Confirm password</label>
            <input type="password" {...register("confirmPassword")} />
            {errors.confirmPassword ? (
              <span className="err">{errors.confirmPassword.message}</span>
            ) : null}
          </div>
        </div>

        <label className="checkbox">
          <input type="checkbox" {...register("terms")} />
          <span>I agree to the terms and conditions</span>
        </label>
        {errors.terms ? (
          <span className="err">{errors.terms.message}</span>
        ) : null}

        <button className="primaryBtn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "..." : "Create account"}
        </button>
      </form>
    </section>
  );
}
