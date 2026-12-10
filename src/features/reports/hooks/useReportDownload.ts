import { useCallback, useState } from 'react'
import { ApiError } from '../../../services/apiClient'
import {
  financialReportService,
  type ReportPeriod,
} from '../../../services/financialReport.service'
import { saveBlob } from '../../../utils/download'

export const validatePeriod = ({
  startDate,
  endDate,
}: ReportPeriod): string | null => {
  if (!startDate || !endDate) {
    return 'Pilih tanggal awal dan tanggal akhir laporan'
  }
  if (endDate < startDate) {
    return 'Tanggal akhir tidak boleh sebelum tanggal awal'
  }
  return null
}

const toMessage = (err: unknown): string => {
  if (err instanceof ApiError) {
    const first = Object.values(err.fieldErrors ?? {})[0]
    const detail = Array.isArray(first) ? first[0] : first
    return detail ?? err.message
  }
  return 'Tidak bisa terhubung ke server. Coba lagi'
}

export function useReportDownload() {
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const downloadExcel = useCallback(async (period: ReportPeriod) => {
    const invalid = validatePeriod(period)
    if (invalid) {
      setError(invalid)
      return false
    }

    setError(null)
    setDownloading(true)
    try {
      const file = await financialReportService.downloadExcel(period)
      saveBlob(file.blob, file.filename)
      return true
    } catch (err) {
      console.error('[laporan-excel]', err)
      setError(toMessage(err))
      return false
    } finally {
      setDownloading(false)
    }
  }, [])

  const clearError = useCallback(() => setError(null), [])

  return { downloadExcel, downloading, error, clearError }
}
