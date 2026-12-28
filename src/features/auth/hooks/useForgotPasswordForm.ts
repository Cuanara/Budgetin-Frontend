import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { ApiError } from "../../../services/apiClient";
import { forgotPassword } from "../../../services/authService";
import { forgotPasswordSchema, type ForgotPasswordFormValues } from "../schemas";

export function useForgotPasswordForm() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const submit = handleSubmit(async (values) => {
    setServerError("");
    try {
      await forgotPassword(values.email);
      navigate("/reset-password", { state: { email: values.email } });
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : "Tidak bisa terhubung ke server. Coba lagi");
    }
  });

  return {
    register,
    submit,
    isSubmitting,
    serverError,
    emailError: errors.email?.message,
  };
}
