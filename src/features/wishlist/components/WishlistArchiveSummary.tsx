import { formatRupiah } from '../../../utils/format'

interface Props {
  total: number
  count: number
}

const WishlistArchiveSummary = ({ total, count }: Props) => (
  <section className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6">
    <div>
      <p className="text-[11px] text-[#26382D]">Uang yang berhasil kamu tahan</p>
      <p className="mt-1 text-2xl font-bold text-[#0B3B24] sm:text-3xl">
        {formatRupiah(total)}
      </p>
    </div>
    <p className="max-w-xs text-[11px] leading-relaxed text-[#0B3B24] sm:text-right">
      Dari {count} barang yang akhirnya tidak jadi dibeli. Belanja impulsif
      berhasil ditahan.
    </p>
  </section>
)

export default WishlistArchiveSummary