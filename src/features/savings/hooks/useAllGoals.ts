import { useMemo, useState } from 'react'
import { isGoalReached, getGoalPercent } from '../../../utils/savings'
import { useSavings } from './useSavings'

export type GoalTab = 'all' | 'active' | 'reached'
export type GoalSort = 'default' | 'high' | 'low'

const NEXT_SORT: Record<GoalSort, GoalSort> = {
  default: 'high',
  high: 'low',
  low: 'default',
}

export const SORT_LABEL: Record<GoalSort, string> = {
  default: 'Urutan terbaru',
  high: 'Progres tertinggi',
  low: 'Progres terendah',
}

export const useAllGoals = () => {
  const { goals } = useSavings()

  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<GoalTab>('all')
  const [sort, setSort] = useState<GoalSort>('default')

  const counts = useMemo(() => {
    const reached = goals.filter(isGoalReached).length
    return { all: goals.length, active: goals.length - reached, reached }
  }, [goals])

  const rows = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    const filtered = goals.filter(
      (g) =>
        (tab === 'all' ||
          (tab === 'reached' ? isGoalReached(g) : !isGoalReached(g))) &&
        g.name.toLowerCase().includes(keyword),
    )

    if (sort === 'default') return filtered
    const dir = sort === 'high' ? -1 : 1
    return [...filtered].sort(
      (a, b) => dir * (getGoalPercent(a) - getGoalPercent(b)),
    )
  }, [goals, query, tab, sort])

  return {
    rows,
    counts,
    query,
    setQuery,
    tab,
    setTab,
    sort,
    cycleSort: () => setSort((s) => NEXT_SORT[s]),
    isFiltered: query.trim() !== '' || tab !== 'all',
  }
}