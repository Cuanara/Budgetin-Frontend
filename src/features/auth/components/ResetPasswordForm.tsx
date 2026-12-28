import { Check, MailCheck } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import Alert from "../../../components/ui/Alert";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import { useResetPasswordForm } from "../hooks/useResetPasswordForm";
import OtpInput from "./OtpInput";

const OTP_VALID_MINUTES = 10;

export default function ResetPasswordForm() {
  const navigate = useNavigate();
  const {
    email,
    step,
    digits,
    changeDigits,
    otpError,
    isOtpComplete,
    confirmOtpStep,
    backToOtp,
    register,
    submit,
    isSubmitting,
    serverError,
    isVerifyingOtp,
    isDone,
    hasEmail,
    isResending,
    canResend,
    countdownLabel,
    resend,
    passwordError,
    confirmPasswordError,
  } = useResetPasswordForm();

  if (!hasEmail && !isDone) return <Navigate to="/forgot-password" replace />;

  if (isDone) {
    return (
      <div className="mx-auto w-full max-w-sm text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-500 text-white">
          <Check className="size-6" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold">Password diperbarui</h2>
        <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">Password barumu sudah aktif. Silakan masuk dengan password baru.</p>
        <div className="mt-6">
          <Button type="button" onClick={() => navigate("/login", { replace: true })}>
            Masuk
          </Button>
        </div>
      </div>
    );
  }

  if (step === "otp") {
    return (
      <div className="w-full rounded-3xl bg-white p-6 shadow-xl sm:p-8">
        <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-emerald-50 text-primary">
          <MailCheck className="size-6" />
        </div>

        <h2 className="mt-4 text-center text-2xl font-extrabold text-primary">Cek email kamu</h2>
        <p className="mt-2 text-center text-xs leading-relaxed text-muted">
          Kami kirim kode 6 digit ke <strong className="text-gray-900">{email}</strong>. Masukkan kodenya di bawah untuk lanjut.
        </p>

        <div className="mt-6">
          <OtpInput digits={digits} onChange={changeDigits} invalid={!!otpError} disabled={isResending || isVerifyingOtp } />
          {otpError && <p className="mt-3 text-center text-xs text-danger">{otpError}</p>}
        </div>

        <div className="mt-6">
          <Button type="button" onClick={confirmOtpStep} disabled={!isOtpComplete} loading={isVerifyingOtp}>
            Verifikasi
          </Button>
        </div>

        <div className="mt-5 text-center text-xs text-muted">
          <p>
            Belum dapat kode?{" "}
            {canResend ? (
              <span className="font-medium text-gray-900">Kirim ulang sekarang</span>
            ) : (
              <>
                Kirim ulang dalam <span className="font-bold text-gray-900">{countdownLabel}</span>
              </>
            )}
          </p>
          <button
            type="button"
            onClick={resend}
            disabled={!canResend || isResending}
            className="mt-3 text-xs font-semibold text-primary hover:underline disabled:cursor-not-allowed disabled:opacity-50 disabled:no-underline"
          >
            Kirim ulang
          </button>
        </div>

        <p className="mt-8 border-t border-line pt-4 text-center text-[11px] leading-relaxed text-muted">
          Kode berlaku {OTP_VALID_MINUTES} menit. Jangan bagikan kode ini ke siapa pun, termasuk ke tim Budgetin.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-center text-2xl font-extrabold sm:text-3xl lg:text-left lg:text-4xl">Buat password baru</h2>
      <p className="mt-2 text-center text-xs text-muted sm:text-sm lg:text-left">Minimal 8 karakter dengan kombinasi huruf dan angka.</p>

      <form onSubmit={submit} noValidate className="mt-6 space-y-5 sm:mt-8">
        {serverError && <Alert message={serverError} />}

        <Input
          label="Password baru"
          type="password"
          placeholder="Masukkan password baru"
          autoComplete="new-password"
          error={passwordError}
          {...register("password")}
        />

        <Input
          label="Ulangi password"
          type="password"
          placeholder="Ketik ulang password"
          autoComplete="new-password"
          error={confirmPasswordError}
          {...register("confirmPassword")}
        />

        <Button type="submit" loading={isSubmitting}>
          Simpan password
        </Button>

        <p className="text-center text-xs text-muted">
          Salah kode OTP?{" "}
          <button type="button" onClick={backToOtp} className="font-semibold text-primary hover:underline">
            Ubah kode OTP
          </button>
        </p>
      </form>
    </div>
  );
}
