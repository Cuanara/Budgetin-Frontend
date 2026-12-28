import { useEffect, useRef, useState } from "react";
import { Camera } from "lucide-react";
import Modal from "../../../components/ui/Modal";

interface Props {
  open: boolean;
  onClose: () => void;
  onCapture: (file: File) => void;
}

const CameraModal = ({ open, onClose, onCapture }: Props) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    const requestCamera = navigator.mediaDevices?.getUserMedia
      ? navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false })
      : Promise.reject(new Error("unsupported"));

    requestCamera
      .then((stream) => {
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const message =
          err instanceof Error && err.message === "unsupported"
            ? "Browser tidak mendukung akses kamera."
            : "Kamera tidak bisa diakses. Pastikan izin kamera sudah diaktifkan.";
        setError(message);
      });

    return () => {
      cancelled = true;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, [open]);

  const handleClose = () => {
    setError("");
    setReady(false);
    onClose();
  };

  const handleCapture = () => {
    const video = videoRef.current;
    if (!video || !ready) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], "camera-photo.jpg", { type: "image/jpeg" });
        setError("");
        setReady(false);
        onCapture(file);
      },
      "image/jpeg",
      0.9,
    );
  };

  return (
    <Modal open={open} onClose={handleClose} labelledBy="camera-modal-title" size="md" contentClassName="!rounded-[28px] !p-6">
      <h2 id="camera-modal-title" className="text-xl font-semibold text-gray-900">
        Ambil Foto
      </h2>

      {error ? (
        <p className="mt-4 rounded-2xl bg-red-50 p-4 text-sm text-red-600">{error}</p>
      ) : (
        <div className="mt-4 overflow-hidden rounded-2xl bg-black">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            onLoadedMetadata={() => setReady(true)}
            className="aspect-video w-full -scale-x-100 object-cover"
          />
        </div>
      )}

      <div className="mt-5 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={handleClose}
          className="cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100"
        >
          Batal
        </button>
        {!error && (
          <button
            type="button"
            disabled={!ready}
            onClick={handleCapture}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0B3B24] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#092e1c] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Camera size={16} aria-hidden="true" />
            Ambil
          </button>
        )}
      </div>
    </Modal>
  );
};

export default CameraModal;
