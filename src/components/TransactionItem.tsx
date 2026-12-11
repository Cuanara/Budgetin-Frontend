import type { Transaction } from "../types/transaction";

type Props = {
  item: Transaction;
  onView: (item: Transaction) => void;
};

export function TransactionItem({ item, onView }: Props) {
  return (
    <li className="flex items-center justify-between border-b py-3">
      <div>
        <p className="font-medium">{item.title}</p>
        <p className="text-sm text-gray-500">{item.date}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className={item.type === "income" ? "text-green-600" : "text-red-600"}>
          Rp{item.amount.toLocaleString("id-ID")}
        </span>
        <button
          type="button"
          onClick={() => onView(item)}
          aria-label={`Lihat detail ${item.title}`}
          className="rounded-lg p-2 text-teal-800 hover:bg-teal-50"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>
    </li>
  );
}