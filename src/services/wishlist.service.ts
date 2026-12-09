import type {
  WishlistDecision,
  WishlistFormValues,
  WishlistItem,
  WishlistStatus,
} from '../types/wishlist'
import { apiClient } from './apiClient'

// bentuk respons BE (WishlistResource)
interface ApiWishlist {
  id: string
  savings_goal_id: string | null
  item_name: string
  purchase_url: string | null
  price: number | string
  saved_amount: number | string
  delay_days: number | string | null
  remaining_days: number | string
  status: WishlistStatus
  created_at: string | null
  updated_at: string | null
}

// daftar wishlist dibungkus { items: [...], total_wishlist_savings }
type ApiWishlistList =
  | ApiWishlist[]
  | { items: ApiWishlist[] }
  | { data: ApiWishlist[] }

const toList = (data: ApiWishlistList): ApiWishlist[] =>
  Array.isArray(data) ? data : 'items' in data ? data.items : data.data

export const toWishlistItem = (w: ApiWishlist): WishlistItem => {
  const delayDays = Number(w.delay_days) || 0
  const remaining = Number(w.remaining_days) || 0
  const dayElapsed = Math.min(delayDays, Math.max(0, delayDays - remaining))

  const decision: WishlistDecision | undefined =
    w.status === 'bought'
      ? 'bought'
      : w.status === 'archived' || w.status === 'cancelled'
        ? 'cancelled'
        : undefined

  return {
    id: w.id,
    name: w.item_name,
    price: Number(w.price) || 0,
    saved: Number(w.saved_amount) || 0,
    link: w.purchase_url ?? undefined,
    delayDays,
    dayElapsed,
    createdAt: w.created_at ?? undefined,
    decision,
    // BE belum menyimpan waktu arsip; updated_at terakhir dipakai sebagai gantinya
    archivedAt: decision === 'cancelled' ? (w.updated_at ?? undefined) : undefined,
    savingsGoalId: w.savings_goal_id ?? undefined,
    status: w.status,
  }
}

export const WishlistService = {
  // aktif (delayed + pending_decision) dan arsip diambil terpisah, karena
  // filter "tab" di BE menentukan status mana yang ikut
  async getAll(signal?: AbortSignal): Promise<WishlistItem[]> {
    const [active, archived] = await Promise.all([
      apiClient<ApiWishlistList>('/wishlists?tab=active', { signal }),
      apiClient<ApiWishlistList>('/wishlists?tab=archived', { signal }),
    ])
    return [...toList(active.data), ...toList(archived.data)].map(toWishlistItem)
  },

  async create(values: WishlistFormValues): Promise<void> {
    await apiClient<ApiWishlist>('/wishlists', {
      method: 'POST',
      body: JSON.stringify({
        item_name: values.name,
        price: values.price,
        category: values.category,
        delay_days: values.delayDays,
        ...(values.link ? { purchase_url: values.link } : {}),
      }),
    })
  },

  async remove(id: string): Promise<void> {
    await apiClient<null>(`/wishlists/${id}`, { method: 'DELETE' })
  },

  async archive(id: string): Promise<void> {
    await apiClient<ApiWishlist>(`/wishlists/${id}/archive`, { method: 'POST' })
  },

  async unarchive(id: string, delayDays?: number): Promise<void> {
    await apiClient<ApiWishlist>(`/wishlists/${id}/unarchive`, {
      method: 'POST',
      body: JSON.stringify(delayDays ? { delay_days: delayDays } : {}),
    })
  },

  async confirmPurchase(id: string, purchased: boolean): Promise<void> {
    await apiClient<ApiWishlist>(`/wishlists/${id}/confirm-purchase`, {
      method: 'POST',
      body: JSON.stringify({ purchased }),
    })
  },
}