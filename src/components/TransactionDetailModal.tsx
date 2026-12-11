import type { Transaction } from "../types/transaction";

type Props = {
  item: Transaction;
  onClose: () => void;
};

export function TransactionDetailModal({ item, onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div role="dialog" aria-modal="true" className="w-full max-w-sm rounded-2xl bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold">Detail Transaksi</h2>
        <p>Nama: {item.title}</p>
        <p>Jenis: {item.type === "income" ? "Pemasukan" : "Pengeluaran"}</p>
        <p>Nominal: Rp{item.amount.toLocaleString("id-ID")}</p>
        <p>Tanggal: {item.date}</p>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-teal-800 py-2 text-white"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}