import { Clock, Heart, Home, PieChart, WalletMinimal } from 'lucide-react'
import { SavingsIcon } from '../components/icons'
import type { NavItem } from '../types/navigation'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: Home },
  { label: 'Wishlist', path: '/wishlist', icon: Heart },
  { label: 'Budget', path: '/budget', icon: PieChart },
  { label: 'Tabungan', path: '/savings', icon: SavingsIcon },
  { label: 'Riwayat Transaksi', path: '/transactions', icon: Clock },
]