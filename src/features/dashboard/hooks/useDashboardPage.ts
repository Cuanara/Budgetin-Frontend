import { useCallback, useEffect } from 'react'
import { useBudgetStore } from '../../../stores/useBudgetStore'
import { useDashboardData } from './useDashboardData'

export const useDashboardPage = () => {
  const transactions = useBudgetStore((s) => s.transactions)
  const isTransactionModalOpen = useBudgetStore((s) => s.isTransactionModalOpen)
  const toastMessage = useBudgetStore((s) => s.toastMessage)
  const setTransactionModalOpen = useBudgetStore((s) => s.setTransactionModalOpen)
  const clearToast = useBudgetStore((s) => s.clearToast)
  const fetchTransactions = useBudgetStore((s) => s.fetchTransactions)
  const { summary, yearlyReports, loading } = useDashboardData()

  // muat transaksi dari BE setiap beranda dibuka
  useEffect(() => {
    void fetchTransactions()
  }, [fetchTransactions])

  const openTransactionModal = useCallback(() => {
    setTransactionModalOpen(true)
  }, [setTransactionModalOpen])

  const closeTransactionModal = useCallback(() => {
    setTransactionModalOpen(false)
  }, [setTransactionModalOpen])

  return {
    summary,
    transactions,
    yearlyReports,
    loading,
    isTransactionModalOpen,
    toastMessage,
    openTransactionModal,
    closeTransactionModal,
    clearToast,
  }
}