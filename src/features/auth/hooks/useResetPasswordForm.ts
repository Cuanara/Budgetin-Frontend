import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import { useCountdown } from "../../../hooks/useCountdown";
import { ApiError } from "../../../services/apiClient";
import { forgotPassword, resetPassword, verifyResetOtp } from "../../../services/authService";
import { resetPasswordSchema, type ResetPasswordFormValues } from "../schemas";

const RESEND_SECONDS = 45;

export function useResetPasswordForm() {
  const location = useLocation();
  const email = (location.state as { email?: string } | null)?.email ?? "";

  const [step, setStep] = useState<"otp" | "password">("otp");
  const [digits, setDigits] = useState<string[]>(Array(6).fill(""));
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [resetToken, setResetToken] = useState("");
  const [otpError, setOtpError] = useState("");
  const [serverError, setServerError] = useState("");
  const [isDone, setIsDone] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const countdown = useCountdown(RESEND_SECONDS);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const otpCode = digits.join("");
  const isOtpComplete = otpCode.length === 6;

  const changeDigits = (next: string[]) => {
    setDigits(next);
    if (otpError) setOtpError("");
    if (serverError) setServerError("");
  };

    const confirmOtpStep = async () => {
      if (!isOtpComplete) {
        setOtpError("Masukkan 6 digit kode OTP");
        return;
      }
      setOtpError("");
      setServerError("");
      setIsVerifyingOtp(true);
      try {
        const data = await verifyResetOtp(email, otpCode);
        setResetToken(data.reset_token);
        setStep("password");
      } catch (err) {
        const detail =
          err instanceof ApiError && err.fieldErrors
          ? Object.values(err.fieldErrors).flat()[0]
          : undefined;
        setOtpError(
          detail ||
            (err instanceof ApiError ? err.message : "Tidak bisa terhubung ke server. Coba lagi"),
        );
      } finally {
        setIsVerifyingOtp(false);
      }
    };

  const backToOtp = () => {
    setServerError("");
    setStep("otp");
  };

    const submit = handleSubmit(async (values) => {
      setServerError("");
      try {
        await resetPassword({
          email,
          reset_token: resetToken,
          password: values.password,
          password_confirmation: values.confirmPassword,
        });
        setIsDone(true);
      } catch (err) {
        if (err instanceof ApiError && (err.status === 422 || err.status === 400)) {
          const detail = err.fieldErrors
            ? Object.values(err.fieldErrors).flat()[0]
            : undefined;
          const message = detail || err.message || "Kode OTP tidak valid atau sudah kedaluwarsa.";
          if (/otp|kode|kedaluwarsa|kadaluarsa/i.test(message)) {
            setOtpError(message);
            setStep("otp");
          } else {
            setServerError(message);
          }
        } else if (err instanceof ApiError) {
          setServerError(err.message);
        } else {
          setServerError("Tidak bisa terhubung ke server. Coba lagi");
        }
      }
    });

  const resend = async () => {
    if (!email || countdown.remaining > 0) return;
    setOtpError("");
    setServerError("");
    setIsResending(true);
    try {
      await forgotPassword(email);
      countdown.restart();
    } catch (err) {
      setOtpError(err instanceof ApiError ? err.message : "Tidak bisa terhubung ke server. Coba lagi");
    } finally {
      setIsResending(false);
    }
  };

  return {
    email,
    step,
    digits,
    isVerifyingOtp,
    changeDigits,
    otpError,
    isOtpComplete,
    confirmOtpStep,
    backToOtp,
    register,
    submit,
    isSubmitting,
    serverError,
    isDone,
    hasEmail: !!email,
    isResending,
    canResend: countdown.remaining <= 0,
    countdownLabel: countdown.label,
    resend,
    passwordError: errors.password?.message,
    confirmPasswordError: errors.confirmPassword?.message,
  };
}
