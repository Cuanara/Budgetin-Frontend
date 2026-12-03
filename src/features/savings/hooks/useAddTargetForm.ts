import { useState, type FormEvent } from 'react'
import { useSavingsStore } from '../../../stores/savingsStore'
import { addTargetSchema } from '../schemas'

export const useAddTargetForm = (onClose: () => void) => {
  const addGoal = useSavingsStore((s) => s.addGoal)

  const [name, setName] = useState('')
  const [digits, setDigits] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const close = () => {
    if (submitting) return

    setName('')
    setDigits('')
    setError('')
    onClose()
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()

    if (submitting) return

    const result = addTargetSchema.safeParse({
      name,
      target: Number(digits),
    })

    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }

    setError('')
    setSubmitting(true)

    try {
      const success = await addGoal(
        result.data.name,
        result.data.target,
      )

      if (!success) return

      setName('')
      setDigits('')
      onClose()
    } finally {
      setSubmitting(false)
    }
  }

  return {
    name,
    setName,
    targetText: digits ? Number(digits).toLocaleString('id-ID') : '',
    setTarget: (value: string) => setDigits(value.replace(/\D/g, '')),
    error,
    submitting,
    submit,
    close,
  }
}