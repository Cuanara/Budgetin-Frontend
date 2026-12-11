import { useState } from "react";
import type { Transaction } from "../types/transaction";

export function useTransactionDetail() {
  const [selected, setSelected] = useState<Transaction | null>(null);

  return {
    selected,
    openDetail: (item: Transaction) => setSelected(item),
    closeDetail: () => setSelected(null),
  };
}