import { API_PATHS } from '../constants/api'
import { apiDownload } from './apiClient'

// Format tanggal YYYY-MM-DD (sesuai validasi BE)
export type ReportPeriod = { startDate: string; endDate: string }

const toQuery = ({ startDate, endDate }: ReportPeriod) =>
  new URLSearchParams({ start_date: startDate, end_date: endDate }).toString()

export const financialReportService = {
  // Unduh laporan Excel. Nama file dari BE tidak selalu terbaca browser (CORS),
  // jadi disediakan nama cadangan dengan format yang sama seperti BE.
  async downloadExcel(
    period: ReportPeriod,
  ): Promise<{ blob: Blob; filename: string }> {
    const file = await apiDownload(
      `${API_PATHS.financialReportsExport}?${toQuery(period)}`,
    )
    return {
      blob: file.blob,
      filename:
        file.filename ??
        `laporan-keuangan-${period.startDate}-sampai-${period.endDate}.xlsx`,
    }
  },
}
