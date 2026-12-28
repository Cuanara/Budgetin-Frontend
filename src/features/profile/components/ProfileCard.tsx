import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Pencil } from 'lucide-react'
import PhotoSourceModal from './PhotoSourceModal'
import CameraModal from './CameraModal'

interface ProfileCardProps {
  name: string
  joinedDate: string
  photoUrl: string | null
  onNameChange: (name: string) => Promise<boolean>
  onPhotoChange: (file: File) => void
}

const MAX_SIZE = 2 * 1024 * 1024
const MAX_NAME = 30
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export const ProfileCard = ({
  name,
  joinedDate,
  photoUrl,
  onNameChange,
  onPhotoChange,
}: ProfileCardProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const [saving, setSaving] = useState(false)
  const [cameraOpen, setCameraOpen] = useState(false)
  const [photoError, setPhotoError] = useState('')
  const [sourceOpen, setSourceOpen] = useState(false)
  const galleryRef = useRef<HTMLInputElement>(null)
  const cameraRef = useRef<HTMLInputElement>(null)

  const trimmed = draft.trim()
  const canSave = trimmed.length > 0 && trimmed !== name && !saving

  const startEdit = () => {
    setDraft(name)
    setIsEditing(true)
  }

  const cancelEdit = () => {
    if (saving) return
    setIsEditing(false)
  }

  const saveName = async (e: FormEvent) => {
    e.preventDefault()
    if (!canSave) return
    setSaving(true)
    try {
      if (await onNameChange(trimmed)) setIsEditing(false)
    } finally {
      setSaving(false)
    }
  }

  const selectPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = '' // agar file yang sama bisa dipilih lagi
    if (!file) return
    if (!ALLOWED_TYPES.includes(file.type)) {
      setPhotoError('Format harus JPG, PNG, atau WEBP')
      return
    }
    if (file.size > MAX_SIZE) {
      setPhotoError('Ukuran foto maksimal 2 MB')
      return
    }
    setPhotoError('')
    onPhotoChange(file)
  }

  const pickGallery = () => {
    setSourceOpen(false)
    galleryRef.current?.click()
  }

  const takePhoto = () => {
    setSourceOpen(false)
    if (window.matchMedia('(pointer: coarse)').matches) {
      cameraRef.current?.click()
      return 
    }
    setCameraOpen(true)
  }

  const handleCameraCapture = (file: File) => {
    setPhotoError('')
    onPhotoChange(file)
    setCameraOpen(false)
  } 

  return (
    <section className="flex h-full flex-col items-center rounded-3xl bg-white p-6 text-center shadow-sm">
      <div className="flex size-[72px] items-center justify-center overflow-hidden rounded-full bg-emerald-100 text-3xl font-medium uppercase text-[#0B3B24]">
        {photoUrl ? (
          <img src={photoUrl} alt="Foto profil" className="size-full object-cover" />
        ) : (
          name.charAt(0)
        )}
      </div>

      {isEditing ? (
        <form onSubmit={saveName} className="mt-5 w-full text-left">
          <label htmlFor="profile-name" className="mb-1.5 block text-xs font-medium text-gray-900">
            Nama
          </label>
          <input
            id="profile-name"
            autoFocus
            value={draft}
            maxLength={MAX_NAME}
            disabled={saving}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && cancelEdit()}
            className="w-full rounded-2xl border-2 border-[#0B6B4A] bg-white px-4 py-3 text-sm text-gray-900 outline-none disabled:opacity-60"
          />
          <p className="mt-1.5 text-right text-[11px] text-gray-600" aria-live="polite">
            {draft.length}/{MAX_NAME}
          </p>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={cancelEdit}
              disabled={saving}
              className="cursor-pointer rounded-full border border-gray-300 bg-white py-3 text-sm font-medium text-gray-900 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={!canSave}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B6B4A] py-3 text-sm font-medium text-white transition hover:bg-[#095A3E] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? (
                <>
                  <span
                    aria-hidden="true"
                    className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                  />
                  Menyimpan...
                </>
              ) : (
                'Simpan'
              )}
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="mt-4 flex items-center gap-2">
            <h2 className="text-lg font-semibold">{name}</h2>
            <button
              type="button"
              aria-label="Edit nama"
              onClick={startEdit}
              className="cursor-pointer text-gray-500 transition-colors hover:text-gray-900"
            >
              <Pencil size={14} />
            </button>
          </div>

          <p className="mt-1 text-[11px] text-gray-500">Bergabung {joinedDate}</p>

          <div className="mt-auto w-full pt-6">
            {photoError && <p className="mb-2 text-[11px] text-red-600">{photoError}</p>}
            <button
              type="button"
              onClick={() => setSourceOpen(true)}
              className="w-full cursor-pointer rounded-full bg-white py-3 text-xs font-medium text-gray-900 shadow-md ring-1 ring-gray-100 transition-colors hover:bg-gray-50"
            >
              {photoUrl ? 'Ganti Foto Profil' : 'Tambah Foto Profil'}
            </button>
          </div>
        </>
      )}

      <input
        ref={galleryRef}
        type="file"
        accept={ALLOWED_TYPES.join(',')}
        onChange={selectPhoto}
        className="hidden"
      />
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="user"
        onChange={selectPhoto}
        className="hidden"
      />

      <PhotoSourceModal
        open={sourceOpen}
        onClose={() => setSourceOpen(false)}
        onTakePhoto={takePhoto}
        onPickGallery={pickGallery}
      />

      <CameraModal 
        open={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onCapture={handleCameraCapture}
      />
    </section>
  )
}