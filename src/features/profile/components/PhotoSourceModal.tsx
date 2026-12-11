import { Camera, Images } from 'lucide-react'
import Modal from '../../../components/ui/Modal'

interface Props {
  open: boolean
  onClose: () => void
  onTakePhoto: () => void
  onPickGallery: () => void
}

const OPTION =
  'flex w-full cursor-pointer items-center gap-4 rounded-2xl bg-[#EFF4EE] px-5 py-4 text-left text-base text-gray-900 transition hover:bg-[#E3EDE2] focus-visible:outline-2 focus-visible:outline-[#0B3B24]'

const PhotoSourceModal = ({ open, onClose, onTakePhoto, onPickGallery }: Props) => (
  <Modal open={open} onClose={onClose} labelledBy="photo-source-title" size="sm" contentClassName="!rounded-[28px] !p-6">
    <h2 id="photo-source-title" className="text-2xl font-semibold text-gray-900">
      Foto profil
    </h2>

    <div className="mt-5 space-y-3">
      <button type="button" onClick={onTakePhoto} className={OPTION}>
        <Camera size={22} className="shrink-0 text-[#0B6B4A]" aria-hidden="true" />
        Ambil Foto
      </button>
      <button type="button" onClick={onPickGallery} className={OPTION}>
        <Images size={22} className="shrink-0 text-[#0B6B4A]" aria-hidden="true" />
        Pilih dari Galeri
      </button>
    </div>

    <button
      type="button"
      onClick={onClose}
      className="mt-6 block w-full cursor-pointer py-2 text-center text-sm font-semibold text-gray-900 hover:underline"
    >
      Batal
    </button>
  </Modal>
)

export default PhotoSourceModal