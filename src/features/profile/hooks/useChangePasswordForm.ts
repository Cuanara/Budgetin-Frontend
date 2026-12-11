import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { ApiError } from '../../../services/apiClient'
import { changePassword } from '../../../services/profileService'
import { useAuthStore } from '../../../stores/authStore'
import { useBudgetStore } from '../../../stores/useBudgetStore'
import { changePasswordSchema, type ChangePasswordFormValues } from '../schemas'

const toMessage = (err: unknown): string => {
  if (err instanceof ApiError) {
    const first = Object.values(err.fieldErrors ?? {})[0]
    const detail = Array.isArray(first) ? first[0] : first
    return detail ?? err.message
  }
  return 'Tidak bisa terhubung ke server. Coba lagi'
}

export const useChangePasswordForm = () => {
  const navigate = useNavigate()
  const showToast = useBudgetStore((s) => s.showToast)
  const email = useAuthStore((s) => s.user?.email ?? '')
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  })

  const newPassword = useWatch({ control, name: 'newPassword' }) ?? ''
  const okLength = newPassword.length >= 8
  const okCase = /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword)
  const okSymbol = /[\d\W_]/.test(newPassword)
  const score = [okLength, okCase, okSymbol].filter(Boolean).length

  const strengthLabel =
    newPassword.length === 0
      ? 'Belum diisi'
      : score === 3
        ? 'Kuat'
        : score === 2
          ? 'Sedang'
          : 'Lemah'

  const submit = handleSubmit(async (values) => {
    setServerError('')
    try {
      await changePassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
        confirmPassword: values.confirmPassword,
      })
      showToast('Password berhasil diperbarui')
      navigate('/profile')
    } catch (err) {
      setServerError(toMessage(err))
    }
  })

  const cancel = () => {
    if (isSubmitting) return
    navigate('/profile')
  }

  return {
    email,
    register,
    submit,
    cancel,
    isSubmitting,
    serverError,
    errors,
    strengthLabel,
    okLength,
    okCase,
    okSymbol,
  }
}