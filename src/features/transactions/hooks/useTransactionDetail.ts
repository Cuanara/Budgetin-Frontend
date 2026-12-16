import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useBudgetStore } from '../../../stores/useBudgetStore'

export const useTransactionDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const transactions = useBudgetStore((s) => s.transactions)
  const fetchTransactions = useBudgetStore((s) => s.fetchTransactions)
  const removeTransaction = useBudgetStore((s) => s.removeTransaction)
  const showToast = useBudgetStore((s) => s.showToast)

  const transaction = transactions.find((t) => t.id === id) ?? null

  // Dibuka langsung lewat URL (refresh): daftar transaksi di store masih kosong
  const [loading, setLoading] = useState(
    () => !useBudgetStore.getState().transactions.some((t) => t.id === id),
  )
  const [confirmOpen, setConfirmOpen] = useState(false)

  useEffect(() => {
    if (!loading) return
    void fetchTransactions().finally(() => setLoading(false))
  }, [loading, fetchTransactions])

  const confirmDelete = () => {
    if (!id) return
    removeTransaction(id)
    showToast('Transaksi berhasil dihapus')
    navigate('/transactions', { replace: true })
  }

  return {
    transaction,
    loading,
    confirmOpen,
    openConfirm: () => setConfirmOpen(true),
    closeConfirm: () => setConfirmOpen(false),
    confirmDelete,
  }
}