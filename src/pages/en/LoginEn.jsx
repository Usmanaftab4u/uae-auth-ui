import React, { useEffect, useMemo, useState } from "react";
import { setPageTitle } from "../../utils/pageTitle";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { clearFlash, getFlash, loginWithEmail } from "../../utils/authStore.js";
import { strictEmail } from "../../utils/validators.js";

export default function LoginEn() {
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
    setPageTitle({
      lang: "en",
      page: "Sign in",
    });
  }, []);

  const schema = useMemo(() => {
    return z.object({
      email: z
        .string()
        .min(1, "Email is required")
        .refine(
          (v) => strictEmail.test(v),
          "Email must be like name@domain.ae (TLD 2–3 chars)"
        ),
      password: z.string().min(1, "Password is required"),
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
      setServerError("Incorrect email or password");
      return;
    }
    navigate("/en/dashboard");
  };

  return (
    <section>
      <h1 className="title">Sign in</h1>
      <p className="subtitle">
        Don’t have an account? <Link to="/en/signup">Create one</Link>
      </p>

      {flash ? <div className="alert success">{flash}</div> : null}
      {serverError ? <div className="alert error">{serverError}</div> : null}

      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label>Email</label>
          <input placeholder="name@domain.ae" {...register("email")} />
          {errors.email ? (
            <span className="err">{errors.email.message}</span>
          ) : null}
        </div>

        <div className="field">
          <label>Password</label>
          <input type="password" {...register("password")} />
          {errors.password ? (
            <span className="err">{errors.password.message}</span>
          ) : null}
        </div>

        <button className="primaryBtn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "..." : "Sign in"}
        </button>
      </form>
    </section>
  );
}
