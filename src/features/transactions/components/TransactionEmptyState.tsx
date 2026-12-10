import { ReceiptText } from 'lucide-react'

interface Props {
  title: string
  description: string
}

const TransactionEmptyState = ({ title, description }: Props) => (
  <div
    role="status"
    className="flex flex-col items-center justify-center px-6 py-16 text-center sm:py-24"
  >
    <ReceiptText
      size={56}
      strokeWidth={1.5}
      aria-hidden="true"
      className="mb-4 text-gray-400"
    />
    <h3 className="text-base font-medium text-gray-600 sm:text-lg">{title}</h3>
    <p className="mt-1 max-w-xs text-xs text-gray-500 sm:text-sm">{description}</p>
  </div>
)

export default TransactionEmptyState