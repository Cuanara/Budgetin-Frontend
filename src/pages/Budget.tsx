import Button from '../components/ui/Button'
import Toast from '../components/ui/Toast'
import AddCategoryModal from '../features/budget/components/AddCategoryModal'
import AllocationChart from '../features/budget/components/AllocationChart'
import PageHeader from '../components/layout/PageHeader'
import CategoryGrid from '../features/budget/components/CategoryGrid'
import DeleteCategoryModal from '../features/budget/components/DeleteCategoryModal'
import IncomeCard from '../features/budget/components/IncomeCard'
import LeftoverModal from '../features/budget/components/LeftoverModal'
import { useBudgetPage } from '../features/budget/hooks/useBudgetPage'
import { BudgetSkeleton } from '../components/skeleton/PageSkeletons'

const Budget = () => {
  const {
    income,
    categories,
    loading,
    error,
    refetch,
    isAddOpen,
    setIsAddOpen,
    categoryToDelete,
    setCategoryToDelete,
    toastMessage,
    closeToast,
    handleAddCategory,
    handleDeleteCategory,
    leftover,
    leftoverSubmitting,
    closeLeftover,
    submitLeftover,
  } = useBudgetPage()

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Budget" />
        <BudgetSkeleton />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Budget" />
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
          <p className="mb-4 text-sm text-gray-600">{error}</p>
          <Button
            type="button"
            variant="outline"
            fullWidth={false}
            onClick={refetch}
          >
            Coba lagi
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Budget" />

      {/* Tombol di bawah notifikasi, rata kanan (HP: selebar layar) */}
      <div className="flex flex-col sm:flex-row sm:justify-end">
        <Button type="button" fullWidth={false} onClick={() => setIsAddOpen(true)}>
          + Tambah Kategori
        </Button>
      </div>

      <IncomeCard income={income} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[repeat(2,minmax(9.25rem,auto))] lg:auto-rows-[minmax(9.25rem,auto)]">
        <AllocationChart
          income={income}
          categories={categories}
          className="md:col-span-2 lg:col-span-1 lg:row-span-2"
        />

        <CategoryGrid
          categories={categories}
          income={income}
          onDelete={setCategoryToDelete}
        />
      </div>

      {isAddOpen && (
        <AddCategoryModal
          categories={categories}
          income={income}
          onSubmit={handleAddCategory}
          onClose={() => setIsAddOpen(false)}
        />
      )}

      {categoryToDelete && (
        <DeleteCategoryModal
          category={categoryToDelete}
          onConfirm={() => handleDeleteCategory(categoryToDelete)}
          onClose={() => setCategoryToDelete(null)}
        />
      )}

      {leftover && (
        <LeftoverModal
          data={leftover}
          submitting={leftoverSubmitting}
          onSelect={submitLeftover}
          onClose={closeLeftover}
        />
      )}

      {toastMessage && (
        <Toast message={toastMessage} onClose={closeToast} />
      )}
    </div>
  )
}

export default Budget