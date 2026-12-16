import { Trash2 } from 'lucide-react'
import Modal from './Modal'

interface Props {
  open: boolean
  title: string
  description: string
  cancelLabel?: string
  confirmLabel: string
  onCancel: () => void
  onConfirm: () => void
}

const ConfirmDialog = ({
  open,
  title,
  description,
  cancelLabel = 'Batal',
  confirmLabel,
  onCancel,
  onConfirm,
}: Props) => (
  <Modal
    open={open}
    onClose={onCancel}
    labelledBy="confirm-dialog-title"
    size="sm"
    contentClassName="!rounded-[28px] !p-6"
  >
    <div className="flex flex-col items-center text-center">
      <span className="grid size-12 place-items-center rounded-full bg-orange-100 text-[#C2410C]">
        <Trash2 size={20} aria-hidden="true" />
      </span>
      <h2
        id="confirm-dialog-title"
        className="mt-4 text-lg font-semibold text-gray-900"
      >
        {title}
      </h2>
      <p className="mt-2 max-w-xs text-xs leading-relaxed text-gray-600">
        {description}
      </p>
    </div>

    <div className="mt-6 grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={onCancel}
        className="cursor-pointer rounded-full border border-gray-200 bg-white py-3 text-sm font-medium text-gray-900 transition hover:bg-gray-50"
      >
        {cancelLabel}
      </button>
      <button
        type="button"
        onClick={onConfirm}
        className="cursor-pointer rounded-full bg-[#B42318] py-3 text-sm font-medium text-white transition hover:bg-[#912018]"
      >
        {confirmLabel}
      </button>
    </div>
  </Modal>
)

export default ConfirmDialog