import { Skeleton, SkeletonCard, SkeletonRegion } from './Skeleton'

// kartu angka: label, nilai besar, keterangan
const StatCard = () => (
  <SkeletonCard>
    <Skeleton className="h-3.5 w-28" />
    <Skeleton className="mt-3 h-6 w-full" />
    <Skeleton className="mt-3 h-3 w-24" />
  </SkeletonCard>
)

const StatRow = () => (
  <div className="grid gap-4 sm:grid-cols-3">
    <StatCard />
    <StatCard />
    <StatCard />
  </div>
)

// kartu daftar: judul, satu garis penuh, satu garis pendek
const ListCard = () => (
  <SkeletonCard>
    <Skeleton className="h-4 w-60" />
    <Skeleton className="mt-3 h-3.5 w-full" />
    <Skeleton className="mt-3 h-3 w-80 max-w-full" />
  </SkeletonCard>
)

const ChartCard = ({
  titleClass,
  className,
}: {
  titleClass: string
  className?: string
}) => (
  <SkeletonCard className={className}>
    <Skeleton className={`h-4 ${titleClass}`} />
    <Skeleton className="mt-4 h-48 w-full rounded-2xl" />
    <Skeleton className="mt-4 h-3 w-40" />
  </SkeletonCard>
)

export const DashboardSkeleton = () => (
  <SkeletonRegion className="space-y-4">
    <StatRow />
    <div className="grid gap-4 lg:grid-cols-3">
      <ChartCard titleClass="w-52" className="lg:col-span-2" />
      <ChartCard titleClass="w-36" />
    </div>
    <ListCard />
    <ListCard />
  </SkeletonRegion>
)

export const BudgetSkeleton = () => (
  <SkeletonRegion className="space-y-4">
    <StatRow />
    <ListCard />
    <ListCard />
    <ListCard />
    <ListCard />
  </SkeletonRegion>
)

export const SavingsSkeleton = () => (
  <SkeletonRegion className="space-y-4">
    <SkeletonCard roomy>
      <Skeleton className="h-3.5 w-60" />
      <Skeleton className="mt-3 h-8 w-96 max-w-full" />
      <Skeleton className="mt-3 h-3 w-full max-w-[474px]" />
    </SkeletonCard>

    <div className="grid gap-4 sm:grid-cols-3">
      {[0, 1, 2].map((i) => (
        <SkeletonCard key={i}>
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="mt-3 h-3 w-full" />
          <Skeleton className="mt-3 h-3 w-24" />
        </SkeletonCard>
      ))}
    </div>

    <SkeletonCard>
      <Skeleton className="h-4 w-60" />
      <Skeleton className="mt-3 h-3.5 w-full" />
      <Skeleton className="mt-4 h-3.5 w-full" />
      <Skeleton className="mt-4 h-3 w-80 max-w-full" />
    </SkeletonCard>
  </SkeletonRegion>
)

export const WishlistSkeleton = () => (
  <SkeletonRegion className="space-y-4">
    <Skeleton className="h-20 w-full rounded-2xl" />

    <SkeletonCard>
      <Skeleton className="h-3.5 w-60" />
      <Skeleton className="mt-3 h-7 w-80 max-w-full" />
      <Skeleton className="mt-3 h-3 w-full max-w-[478px]" />
    </SkeletonCard>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <SkeletonCard key={i}>
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="mt-3 h-3.5 w-full" />
          <Skeleton className="mt-3 h-3 w-24" />
          <Skeleton className="mt-4 h-10 w-full" />
        </SkeletonCard>
      ))}
    </div>
  </SkeletonRegion>
)

// hanya baris daftar; kotak pencarian dan tab di halaman tetap asli
export const TransactionRowsSkeleton = () => (
  <SkeletonRegion className="mt-4 divide-y divide-[#EEF3EF]">
    {Array.from({ length: 6 }, (_, i) => (
      <div key={i} className="flex items-center justify-between gap-4 py-3">
        <div className="flex items-center gap-3">
          <Skeleton className="size-10 shrink-0" />
          <div>
            <Skeleton className="h-3.5 w-36" />
            <Skeleton className="mt-2 h-3 w-24" />
          </div>
        </div>
        <Skeleton className="h-3.5 w-20" />
      </div>
    ))}
  </SkeletonRegion>
)