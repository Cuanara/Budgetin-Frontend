import { Link } from 'react-router-dom'
import Alert from '../../../components/ui/Alert'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import { useForgotPasswordForm } from '../hooks/useForgotPasswordForm'

export default function ForgotPasswordForm() {
  const {
    register,
    submit,
    isSubmitting,
    serverError,
    emailError,
  } = useForgotPasswordForm()

  return (
    <div>
      <h2 className="text-center text-2xl font-extrabold sm:text-3xl lg:text-left lg:text-4xl">Lupa password?</h2>
      <p className="mt-2 text-center text-xs text-muted sm:text-sm lg:text-left">Masukkan emailmu, nanti kami kirim kode OTP untuk reset password.</p>

      <form onSubmit={submit} noValidate className="mt-6 space-y-5 sm:mt-8">
        {serverError && <Alert message={serverError} />}

        <Input label="Email" type="email" placeholder="nama@email.com" autoComplete="email" error={emailError} {...register("email")} />

        <Button type="submit" loading={isSubmitting}>
          Kirim kode OTP
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Ingat password?{" "}
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Masuk
        </Link>
      </p>
    </div>
  );
}