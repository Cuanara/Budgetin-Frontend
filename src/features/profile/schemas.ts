import { z } from 'zod'

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Password saat ini wajib diisi'),
    newPassword: z
      .string()
      .min(1, 'Password baru wajib diisi')
      .min(8, 'Minimal 8 karakter')
      .regex(/[a-z]/, 'Harus mengandung huruf kecil')
      .regex(/[A-Z]/, 'Harus mengandung huruf besar')
      .regex(/[\d\W_]/, 'Harus mengandung angka atau simbol'),
    confirmPassword: z.string().min(1, 'Konfirmasi password wajib diisi'),
  })
  .refine((v) => v.newPassword !== v.currentPassword, {
    path: ['newPassword'],
    message: 'Password baru harus berbeda dari password saat ini',
  })
  .refine((v) => v.newPassword === v.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Konfirmasi password tidak sama',
  })

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>