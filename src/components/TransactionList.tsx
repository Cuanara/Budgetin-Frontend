"use client";

import { useTransactionDetail } from "../hooks/useTransactionDetail";
import type { Transaction } from "../types/transaction";
import { TransactionDetailModal } from "./TransactionDetailModal";
import { TransactionItem } from "./TransactionItem";

const dummy = [
  { id: "1", title: "Gaji", type: "income", amount: 3000000, date: "1 Desember 2026" },
  { id: "2", title: "Makan siang", type: "expense", amount: 25000, date: "7 Desember 2026" },
] as Transaction[];
export function TransactionList() {
  const { selected, openDetail, closeDetail } = useTransactionDetail();

  return (
    <>
      <ul>
        {dummy.map((item) => (
          <TransactionItem key={item.id} item={item} onView={openDetail} />
        ))}
      </ul>
      {selected && <TransactionDetailModal item={selected} onClose={closeDetail} />}
    </>
  );
}