import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { EXTEND_DAYS } from '../constants/wishlist'
import { WishlistService } from '../services/wishlist.service'
import type {
  WishlistDecision,
  WishlistFormValues,
  WishlistItem,
} from '../types/wishlist'
import { useBudgetStore } from './useBudgetStore'

// penanda yang hanya ada di sisi FE (BE belum menyimpannya)
type LocalFlags = Pick<WishlistItem, 'saving' | 'notifyWhenEnough' | 'notified'>

interface WishlistState {
  allItems: WishlistItem[]
  flags: Record<string, LocalFlags>
  loaded: boolean
  loading: boolean
  ready: boolean
  insufficientId: string | null
  sufficientId: string | null
  lastArchivedId: string | null
  fulfillId: string | null
  fulfillReady: boolean
  fetch: () => Promise<void>
  ensureLoaded: () => Promise<void>
  create: (values: WishlistFormValues) => Promise<void>
  add: (item: WishlistItem) => void
  extend: (id: string) => void
  decide: (id: string, decision: WishlistDecision) => void
  restore: (id: string) => void
  replace: (item: WishlistItem) => void
  remove: (id: string) => void
  clearArchiveNotice: () => void
  showInsufficient: (id: string) => void
  showSufficient: (id: string) => void
  dismissSufficient: (id: string) => void
  startSaving: (id: string, notify: boolean) => void
  markNotified: (id: string) => void
  askFulfilled: (id: string, ready: boolean) => void
  clearFulfill: () => void
}

const patch = (
  items: WishlistItem[],
  id: string,
  changes: Partial<WishlistItem>,
) => items.map((item) => (item.id === id ? { ...item, ...changes } : item))

const withFlags = (items: WishlistItem[], flags: Record<string, LocalFlags>) =>
  items.map((item) => (flags[item.id] ? { ...item, ...flags[item.id] } : item))

const toast = (message: string) => useBudgetStore.getState().showToast(message)

const errorText = (err: unknown, fallback: string) =>
  err instanceof Error ? err.message : fallback

let inflight: Promise<void> | null = null

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => {
      const fetchAll = () => {
        inflight ??= (async () => {
          set({ loading: true })
          try {
            const items = await WishlistService.getAll()
            set((s) => ({
              allItems: withFlags(items, s.flags),
              loaded: true,
            }))
          } catch {
            // gagal: biarkan data sebelumnya
          } finally {
            set({ loading: false, ready: true })
            inflight = null
          }
        })()
        return inflight
      }

      // jalankan aksi ke BE; kalau gagal, tampilkan pesan dan samakan lagi dengan BE
      const sync = async (action: () => Promise<void>, fallback: string) => {
        try {
          await action()
        } catch (err) {
          toast(errorText(err, fallback))
        }
        await fetchAll()
      }

      const setFlags = (id: string, changes: LocalFlags) =>
        set((s) => ({
          flags: { ...s.flags, [id]: { ...s.flags[id], ...changes } },
          allItems: patch(s.allItems, id, changes),
        }))

      return {
        allItems: [],
        flags: {},
        loaded: false,
        loading: false,
        ready: false,
        insufficientId: null,
        sufficientId: null,
        lastArchivedId: null,
        fulfillId: null,
        fulfillReady: false,

        fetch: fetchAll,

        ensureLoaded: async () => {
          if (!get().loaded) await fetchAll()
        },

        // dipanggil form; error dilempar supaya pemanggil bisa menampilkannya
        create: async (values) => {
          await WishlistService.create(values)
          await fetchAll()
        },

        // dipertahankan agar pemanggil lama tidak rusak: sekarang tersimpan ke BE
        add: (item) => {
          void get()
            .create({
              name: item.name,
              link: item.link ?? '',
              price: item.price,
              category: item.category ?? 'Barang',
              delayDays: item.delayDays,
            })
            .catch((err) => toast(errorText(err, 'Gagal menambah wishlist.')))
        },

        // BE belum punya endpoint ubah: arsipkan lalu aktifkan lagi dengan
        // sisa hari + EXTEND_DAYS
        extend: (id) => {
          const item = get().allItems.find((i) => i.id === id)
          if (!item) return
          const remaining = Math.max(0, item.delayDays - item.dayElapsed)

          set((s) => ({
            allItems: patch(s.allItems, id, {
              delayDays: item.delayDays + EXTEND_DAYS,
            }),
          }))

          void sync(async () => {
            await WishlistService.archive(id)
            await WishlistService.unarchive(id, remaining + EXTEND_DAYS)
          }, 'Gagal memperpanjang masa tunda.')
        },

        decide: (id, decision) => {
          set((s) => ({
            sufficientId: null,
            insufficientId: null,
            fulfillId: null,
            fulfillReady: false,
            lastArchivedId: decision === 'cancelled' ? id : s.lastArchivedId,
            allItems: patch(s.allItems, id, {
              decision,
              archivedAt:
                decision === 'cancelled' ? new Date().toISOString() : undefined,
            }),
          }))

          void sync(
            () =>
              decision === 'bought'
                ? WishlistService.confirmPurchase(id, true)
                : WishlistService.archive(id),
            'Gagal menyimpan keputusan wishlist.',
          )
        },

        restore: (id) => {
          set((s) => {
            const rest = { ...s.flags }
            delete rest[id]
            return {
              flags: rest,
              lastArchivedId: s.lastArchivedId === id ? null : s.lastArchivedId,
              allItems: patch(s.allItems, id, {
                decision: undefined,
                archivedAt: undefined,
                dayElapsed: 0,
                saving: undefined,
                notifyWhenEnough: undefined,
                notified: undefined,
              }),
            }
          })

          void sync(
            () => WishlistService.unarchive(id),
            'Gagal mengaktifkan wishlist.',
          )
        },

        // BE belum punya endpoint ubah: perubahan hanya di perangkat ini
        replace: (item) =>
          set((s) => ({
            allItems: s.allItems.map((i) => (i.id === item.id ? item : i)),
          })),

        remove: (id) => {
          set((s) => ({
            lastArchivedId: s.lastArchivedId === id ? null : s.lastArchivedId,
            allItems: s.allItems.filter((item) => item.id !== id),
          }))

          void sync(
            () => WishlistService.remove(id),
            'Gagal menghapus wishlist.',
          )
        },

        clearArchiveNotice: () => set({ lastArchivedId: null }),
        showInsufficient: (id) => set({ insufficientId: id }),
        showSufficient: (id) => set({ sufficientId: id }),

        dismissSufficient: (id) => {
          set({ sufficientId: null })
          setFlags(id, { saving: true, notified: true })
        },

        startSaving: (id, notify) => {
          set({ insufficientId: null })
          setFlags(id, { saving: true, notifyWhenEnough: notify, notified: false })
        },

        markNotified: (id) => setFlags(id, { notified: true }),

        askFulfilled: (id, ready) =>
          set({ fulfillId: id, fulfillReady: ready, sufficientId: null }),

        clearFulfill: () => set({ fulfillId: null, fulfillReady: false }),
      }
    },
    {
      // nama baru supaya data lama (dummy) di localStorage tidak ikut terbawa
      name: 'wishlist-store-v2',
      partialize: (s) => ({ flags: s.flags }),
    },
  ),
)