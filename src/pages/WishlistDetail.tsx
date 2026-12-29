import { ArrowLeft, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/layout/PageHeader";
import WishlistArchiveConfirmModal from "../features/wishlist/components/WishlistArchiveConfirmModal";
import WishlistBalanceCheck from "../features/wishlist/components/WishlistBalanceCheck";
import WishlistDelayCard from "../features/wishlist/components/WishlistDelayCard";
import WishlistDetailSummary from "../features/wishlist/components/WishlistDetailSummary";
import { useWishlistDetail } from "../features/wishlist/hooks/useWishlistDetail";
import { useWishlistReady } from "../features/wishlist/hooks/useWishlistReady";
import { getDaysLeft } from "../utils/wishlist";

const PRIMARY_BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3B24] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#08301d]";

const WishlistDetail = () => {
  const { item, confirmOpen, openConfirm, closeConfirm, archive, fulfill, openLink, addToSavings, restoreItem } = useWishlistDetail();
  const ready = useWishlistReady();

  const active = Boolean(item) && !item?.decision;
  const archived = item?.decision === "cancelled";
  const enough = item ? item.saved >= item.price : false;
  const delayDone = item ? getDaysLeft(item) <= 0 : false;
  const canBuy = enough && delayDone;
  // tombol pintasan: masa tunda selesai, dana belum cukup, belum ditandai menabung
  const canAddToSavings = delayDone && !enough && !item?.saving;

  return (
    <div className="flex flex-col gap-2.5 md:gap-6.5">
      <PageHeader
        title={
          <span className="inline-flex items-center gap-2.5">
            <span className="max-md:hidden">Wishlist</span>
            <ChevronRight className="size-6 shrink-0 max-md:hidden" aria-hidden="true" />
            <span>Detail Wishlist</span>
          </span>
        }
      />

      <div className="flex flex-col items-start gap-4 md:flex-row md:flex-wrap md:items-center md:justify-end md:gap-3">
        <Link
          to={archived ? "/wishlist/archive" : "/wishlist"}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B3B24] transition-colors hover:opacity-80 md:gap-2 md:rounded-full md:bg-white md:px-5 md:py-2.5 md:text-xs md:text-gray-900 md:shadow-sm md:ring-1 md:ring-black/5 md:hover:bg-gray-50 md:hover:opacity-100"
        >
          <ChevronLeft size={18} className="md:hidden" aria-hidden="true" />
          <ArrowLeft size={14} className="hidden md:block" aria-hidden="true" />
          Kembali
        </Link>
        {active && (
          <button type="button" onClick={openConfirm} className={`cursor-pointer ${PRIMARY_BUTTON}`}>
            Arsipkan Wishlist Ini
          </button>
        )}
        {archived && (
          <button type="button" onClick={restoreItem} className={`cursor-pointer ${PRIMARY_BUTTON}`}>
            Kembalikan ke Wishlist
          </button>
        )}
      </div>

      {!ready ? (
        <div className="skeleton h-40 rounded-2xl" />
      ) : !item ? (
        <div className="rounded-2xl bg-white p-8 text-center text-sm text-gray-600 shadow-sm">Wishlist tidak ditemukan.</div>
      ) : (
        <>
          <WishlistDetailSummary item={item} />

          <div className="grid items-stretch gap-5 md:grid-cols-2 md:gap-6">
            <WishlistDelayCard item={item} />
            <WishlistBalanceCheck item={item} />
          </div>

          {active && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {canAddToSavings && (
                  <button type="button" onClick={addToSavings} className={`cursor-pointer ${PRIMARY_BUTTON}`}>
                    <Plus size={14} />
                    Tambahkan Wishlist Pada Tabungan
                  </button>
                )}

                {item.link && (
                  <button
                    type="button"
                    onClick={openLink}
                    disabled={!canBuy}
                    className={`rounded-full px-5 py-2.5 text-xs font-medium text-white transition-colors ${
                      canBuy ? "cursor-pointer bg-[#0B3B24] hover:bg-[#08301d]" : "cursor-not-allowed bg-[#888888]"
                    }`}
                  >
                    Arahkan Ke Link Pembelian
                  </button>
                )}
              </div>

              {canBuy && (
                <button
                  type="button"
                  onClick={fulfill}
                  className={`cursor-pointer rounded-full px-5 py-2.5 text-xs font-medium transition-colors ${
                    item.link ? "border border-[#0B3B24] bg-white text-[#0B3B24] hover:bg-emerald-50" : "bg-[#0B3B24] text-white hover:bg-[#08301d]"
                  }`}
                >
                  Sudah Mewujudkan Wishlist Ini!
                </button>
              )}
            </div>
          )}
        </>
      )}

      <WishlistArchiveConfirmModal open={confirmOpen} onCancel={closeConfirm} onConfirm={archive} />
    </div>
  );
};

export default WishlistDetail;
